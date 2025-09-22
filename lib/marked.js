/**
 * marked - a markdown parser (simplified working version)
 */

(function(root) {
'use strict';

var defaults = {
  gfm: true,
  tables: true,
  breaks: false,
  pedantic: false,
  sanitize: false,
  smartLists: false,
  silent: false
};

/**
 * Lexer
 */

function Lexer(options) {
  this.tokens = [];
  this.tokens.links = {};
  this.options = options || defaults;
}

/**
 * Inline Lexer
 */

function InlineLexer(links, options) {
  this.links = links;
  this.options = options || defaults;
}

/**
 * Renderer
 */

function Renderer(options) {
  this.options = options || defaults;
}

Renderer.prototype.code = function(code, lang, escaped) {
  return '<pre><code>' + (escaped ? code : escape(code)) + '</code></pre>\n';
};

Renderer.prototype.blockquote = function(quote) {
  return '<blockquote>' + quote + '</blockquote>\n';
};

Renderer.prototype.html = function(html) {
  return html;
};

Renderer.prototype.heading = function(text, level, raw) {
  return '<h' + level + '>' + text + '</h' + level + '>\n';
};

Renderer.prototype.hr = function() {
  return '<hr>\n';
};

Renderer.prototype.list = function(body, ordered) {
  var type = ordered ? 'ol' : 'ul';
  return '<' + type + '>' + body + '</' + type + '>\n';
};

Renderer.prototype.listitem = function(text) {
  return '<li>' + text + '</li>';
};

Renderer.prototype.paragraph = function(text) {
  return '<p>' + text + '</p>';
};

Renderer.prototype.table = function(header, body) {
  return '<table>\n<thead>\n' + header + '</thead>\n<tbody>\n' + body + '</tbody>\n</table>\n';
};

Renderer.prototype.tablerow = function(content) {
  return '<tr>' + content + '</tr>';
};

Renderer.prototype.tablecell = function(content, flags) {
  return '<td>' + content + '</td>';
};

Renderer.prototype.strong = function(text) {
  return '<strong>' + text + '</strong>';
};

Renderer.prototype.em = function(text) {
  return '<em>' + text + '</em>';
};

Renderer.prototype.codespan = function(text) {
  return '<code>' + text + '</code>';
};

Renderer.prototype.br = function() {
  return '<br>';
};

Renderer.prototype.del = function(text) {
  return '<del>' + text + '</del>';
};

Renderer.prototype.link = function(href, title, text) {
  return '<a href="' + href + '">' + text + '</a>';
};

Renderer.prototype.image = function(href, title, text) {
  return '<img src="' + href + '" alt="' + text + '">';
};

Renderer.prototype.text = function(text) {
  return text;
};

/**
 * Parsing
 */

function Parser(options) {
  this.tokens = [];
  this.token = null;
  this.options = options || defaults;
  this.renderer = new Renderer(options);
}

Parser.prototype.parse = function(src) {
  this.inline = new InlineLexer(src.links, this.options);
  this.tokens = src.reverse();
  var out = '';
  while (this.next()) {
    out += this.tok();
  }
  return out;
};

Parser.prototype.next = function() {
  return this.token = this.tokens.pop();
};

Parser.prototype.peek = function() {
  return this.tokens[this.tokens.length - 1] || 0;
};

Parser.prototype.parseText = function() {
  var body = this.token.text;
  while (this.peek().type === 'text') {
    body += '\n' + this.next().text;
  }
  return this.inline.output(body);
};

Parser.prototype.tok = function() {
  switch (this.token.type) {
    case 'space': return '';
    case 'hr': return this.renderer.hr();
    case 'heading': return this.renderer.heading(
      this.inline.output(this.token.text),
      this.token.depth,
      this.token.text
    );
    case 'code': return this.renderer.code(
      this.token.text,
      this.token.lang,
      this.token.escaped
    );
    case 'table': {
      var header = '', body = '', i, j, cell, row;
      
      cell = '';
      for (i = 0; i < this.token.header.length; i++) {
        cell += this.renderer.tablecell(
          this.inline.output(this.token.header[i]),
          { header: true }
        );
      }
      header += this.renderer.tablerow(cell);

      for (i = 0; i < this.token.cells.length; i++) {
        row = this.token.cells[i];
        cell = '';
        for (j = 0; j < row.length; j++) {
          cell += this.renderer.tablecell(
            this.inline.output(row[j]),
            { header: false }
          );
        }
        body += this.renderer.tablerow(cell);
      }
      return this.renderer.table(header, body);
    }
    case 'blockquote_start': {
      var body = '';
      while (this.next().type !== 'blockquote_end') {
        body += this.tok();
      }
      return this.renderer.blockquote(body);
    }
    case 'list_start': {
      var body = '', ordered = this.token.ordered;
      while (this.next().type !== 'list_end') {
        body += this.tok();
      }
      return this.renderer.list(body, ordered);
    }
    case 'list_item_start': {
      var body = '';
      while (this.next().type !== 'list_item_end') {
        body += this.token.type === 'text' ? this.parseText() : this.tok();
      }
      return this.renderer.listitem(body);
    }
    case 'html': return this.renderer.html(this.token.text);
    case 'paragraph': return this.renderer.paragraph(this.inline.output(this.token.text));
    case 'text': return this.renderer.paragraph(this.parseText());
    default: return '';
  }
};

/**
 * Simple Inline Lexer
 */

InlineLexer.prototype.output = function(src) {
  var out = src;
  
  // Escape
  out = out.replace(/\\([\\`*{}\[\]()#+\-.!_>])/g, '$1');
  
  // Code
  out = out.replace(/`([^`]+)`/g, function(match, code) {
    return '<code>' + code + '</code>';
  });
  
  // Strong
  out = out.replace(/\*\*([^*]+)\*\*/g, function(match, text) {
    return '<strong>' + text + '</strong>';
  });
  out = out.replace(/__([^_]+)__/g, function(match, text) {
    return '<strong>' + text + '</strong>';
  });
  
  // Em
  out = out.replace(/\*([^*]+)\*/g, function(match, text) {
    return '<em>' + text + '</em>';
  });
  out = out.replace(/_([^_]+)_/g, function(match, text) {
    return '<em>' + text + '</em>';
  });
  
  // Links
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(match, text, href) {
    return '<a href="' + href + '">' + text + '</a>';
  });
  
  return out;
};

/**
 * Lexer
 */

Lexer.prototype.lex = function(src) {
  src = src.replace(/\r\n|\r/g, '\n');
  return this.token(src, true);
};

Lexer.prototype.token = function(src, top) {
  var out = [], link, cap;
  
  while (src) {
    // Newline
    if (cap = /^\n+/.exec(src)) {
      src = src.substring(cap[0].length);
      continue;
    }
    
    // Code
    if (cap = /^ {4}([^\n]+\n*)+/.exec(src)) {
      src = src.substring(cap[0].length);
      cap[0] = cap[0].replace(/\n *$/, '');
      out.push({
        type: 'code',
        text: cap[0]
      });
      continue;
    }
    
    // Heading
    if (cap = /^ *(#{1,6}) +([^\n]+?) *#* *(?:\n+|$)/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({
        type: 'heading',
        depth: cap[1].length,
        text: cap[2]
      });
      continue;
    }
    
    // Table
    if (top && (cap = /^ *\|(.+)\n *\|( *[-:]+[-| :]*)\n((?: *\|.*(?:\n|$))*)/.exec(src))) {
      src = src.substring(cap[0].length);
      
      var item = {
        type: 'table',
        header: cap[1].split('|').map(function(s) { return s.trim(); }),
        align: cap[2].split('|').map(function(s) { return s.trim(); }),
        cells: cap[3].replace(/\n$/, '').split('\n').map(function(row) {
          return row.split('|').map(function(s) { return s.trim(); });
        })
      };
      
      if (item.header.length === item.align.length) {
        out.push(item);
      }
      continue;
    }
    
    // Horizontal rule
    if (cap = /^ {0,3}((?:- *){3,}|(?:_ *){3,}|(?:\* *){3,})(?:\n+|$)/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({ type: 'hr' });
      continue;
    }
    
    // Blockquote
    if (cap = /^ {0,3}> ?([^\n]+(?:\n[^\n]+)*)/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({
        type: 'blockquote_start'
      });
      
      cap = cap[0].replace(/^ *> ?/gm, '');
      var tokens = this.token(cap, top);
      out = out.concat(tokens);
      
      out.push({
        type: 'blockquote_end'
      });
      continue;
    }
    
    // List
    if (cap = /^ {0,3}([*+-]|\d+\.) [\s\S]+?(?:\n{2,}(?! )(?!\1bull )\n*|\s*$)/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({
        type: 'list_start',
        ordered: cap[1].length > 1
      });
      
      // Get each item
      cap = cap[0].match(/^ {0,3}([*+-]|\d+\.) [^\n]*(?:\n(?!\1bull )[^\n]*)*/gm);
      var l = cap.length, i = 0;
      
      for (; i < l; i++) {
        var item = cap[i].replace(/^ *([*+-]|\d+\.) +/, '');
        
        out.push({
          type: 'list_item_start'
        });
        
        var tokens = this.token(item, false);
        out = out.concat(tokens);
        
        out.push({
          type: 'list_item_end'
        });
      }
      
      out.push({
        type: 'list_end'
      });
      continue;
    }
    
    // Paragraph
    if (cap = /^([^\n]+(?:\n[^\n]+)*)/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({
        type: 'paragraph',
        text: cap[0].replace(/\n{2,}/g, '\n')
      });
      continue;
    }
    
    // Text
    if (cap = /[^\n]+/.exec(src)) {
      src = src.substring(cap[0].length);
      out.push({
        type: 'text',
        text: cap[0]
      });
      continue;
    }
  }
  
  return out;
};

/**
 * Marked
 */

function marked(src, opt) {
  try {
    var parser = new Parser(opt);
    return parser.parse(new Lexer(opt).lex(src));
  } catch (e) {
    if (opt && opt.silent) {
      return '<p>An error occurred:</p><pre>' + escape(e.message) + '</pre>';
    }
    throw e;
  }
}

marked.Parser = Parser;
marked.parser = Parser.parse;
marked.Renderer = Renderer;
marked.Lexer = Lexer;
marked.lexer = Lexer.lex;
marked.InlineLexer = InlineLexer;
marked.parse = marked;

marked.setOptions = function(opt) {
  for (var key in opt) {
    if (opt.hasOwnProperty(key)) {
      defaults[key] = opt[key];
    }
  }
  return marked;
};

marked.getDefaults = function() {
  return defaults;
};

function escape(html) {
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = marked;
} else if (typeof define === 'function' && define.amd) {
  define(function() { return marked; });
} else {
  root.marked = marked;
}

// Also assign to window.marked for browser environments
if (typeof window !== 'undefined') {
  window.marked = marked;
}

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));