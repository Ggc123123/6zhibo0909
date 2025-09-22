/*!
 * Highlight.js v11.9.0 (git: b7ec4bfafc)
 * (c) 2006-2023 Ivan Sagalaev and other contributors
 * License: BSD-3-Clause
 */
var hljs = (function () {
  'use strict';

  function deepFreeze(obj) {
    if (obj instanceof Map) {
      obj.clear = delete obj.clear;
      obj.delete = delete obj.delete;
      obj.set = delete obj.set;
    } else if (obj instanceof Set) {
      obj.clear = delete obj.clear;
      obj.delete = delete obj.delete;
      obj.add = delete obj.add;
    }

    Object.freeze(obj);
    Object.getOwnPropertyNames(obj).forEach(function (prop) {
      const value = obj[prop];
      const type = typeof value;
      if ((type === 'object' || type === 'function') && !Object.isFrozen(value)) {
        deepFreeze(value);
      }
    });
    return obj;
  }

  class Response {
    constructor(code) {
      this.code = code;
    }

    get ignoreMatch() {
      return this.code === "ignore";
    }

    get relevance() {
      return 0;
    }
  }

  const escape = function (value) {
    return new RegExp(value.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'), 'm');
  };

  const languageNameRe = '[a-zA-Z]\\w*';
  const modePatterns = {
    begin: /\b[a-z_]\w*\b/,
    end: /\b[a-z_]\w*\b/,
    keyword: /\b[a-z_]\w*\b/,
    built_in: /\b[a-z_]\w*\b/,
    literal: /\b[a-z_]\w*\b/,
    title: /\b[a-z_]\w*\b/,
    section: /\b[a-z_]\w*\b/,
    parent: /\b[a-z_]\w*\b/,
    symbol: /\b[a-z_]\w*\b/,
    bullet: /\b[a-z_]\w*\b/,
    number: /\b[0-9]+\b/,
    string: /["'`]/,
    'function': /\b[a-z_]\w*\b(?=\s*\()/,
    'class': /\b[a-z_]\w*\b(?=\s*(extends|implements)\s+)/,
    'variable': /\b[a-z_]\w*\b/,
    'attribute': /\b[a-z_]\w*\b/,
    'type': /\b[a-z_]\w*\b/,
    'comment': /\/\//,
    'quote': /["'`]/,
    'tag': /<\/?[a-z_][\w\-]*/i,
    'meta': /[a-z_]\w*\b/,
    'link': /https?:\/\/[^\s]+/,
    'addition': /^\+/,
    'deletion': /^-/
  };

  const regex = {
    lookbehind: /(?<=\s)/,
    optional: /(?:\b[a-z_]\w*\b)?/,
    required: /\b[a-z_]\w*\b/
  };

  const DEFAULT_LANGUAGES = {
    javascript: {
      name: 'JavaScript',
      aliases: ['js', 'jsx'],
      keywords: {
        keyword: 'in of if for while finally var new function do return void else break catch instanceof with throw case default try this switch continue typeof delete let yield const export super debugger as async await static import from as class extends',
        literal: 'true false null undefined NaN Infinity',
        built_in: 'eval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Error EvalError InternalError RangeError ReferenceError StopIteration SyntaxError TypeError URIError Number Math Date String RegExp Array Float32Array Float64Array Int16Array Int32Array Int8Array Uint16Array Uint32Array Uint8Array Uint8ClampedArray ArrayBuffer DataView JSON Intl arguments require module console window document global Symbol Set Map WeakSet WeakMap Proxy Reflect Promise'
      },
      contains: [
        {
          className: 'function',
          beginKeywords: 'function',
          end: /\{/,
          excludeEnd: true,
          contains: [
            {
              className: 'title',
              begin: /[A-Za-z$_][0-9A-Za-z$_]*/
            }
          ]
        },
        {
          className: 'string',
          variants: [
            {
              begin: /'/,
              end: /'/,
              contains: [{
                begin: /\\./
              }]
            },
            {
              begin: /"/,
              end: /"/,
              contains: [{
                begin: /\\./
              }]
            }
          ]
        },
        {
          className: 'number',
          begin: /\b\d+(\.\d+)?([eE][+-]?\d+)?/,
          relevance: 0
        },
        {
          className: 'comment',
          begin: /\/\//,
          end: /$/
        },
        {
          className: 'comment',
          begin: /\/\*/,
          end: /\*\//
        }
      ]
    },
    python: {
      name: 'Python',
      aliases: ['py'],
      keywords: {
        keyword: 'and elif is global as in if from raise for except finally print import pass return exec else break not with class assert yield try while continue del or def lambda async await nonlocal|10 None True False',
        built_in: 'Ellipsis NotImplemented'
      },
      contains: [
        {
          className: 'function',
          beginKeywords: 'def',
          end: /:/,
          contains: [
            {
              className: 'title',
              begin: /[A-Za-z_][0-9A-Za-z_]*/
            }
          ]
        },
        {
          className: 'string',
          variants: [
            {
              begin: /'/,
              end: /'/,
              contains: [{
                begin: /\\./
              }]
            },
            {
              begin: /"/,
              end: /"/,
              contains: [{
                begin: /\\./
              }]
            }
          ]
        },
        {
          className: 'number',
          begin: /\b\d+(\.\d+)?([eE][+-]?\d+)?/,
          relevance: 0
        },
        {
          className: 'comment',
          begin: /#/,
          end: /$/
        }
      ]
    },
    css: {
      name: 'CSS',
      case_insensitive: true,
      contains: [
        {
          className: 'comment',
          begin: /\/\*/,
          end: /\*\//
        },
        {
          className: 'selector-tag',
          begin: /[a-zA-Z-][a-zA-Z0-9_-]*/
        },
        {
          className: 'selector-id',
          begin: /#[a-zA-Z-][a-zA-Z0-9_-]*/
        },
        {
          className: 'selector-class',
          begin: /\.[a-zA-Z-][a-zA-Z0-9_-]*/
        },
        {
          className: 'string',
          begin: /"/,
          end: /"/,
          contains: [{
            begin: /\\./
          }]
        },
        {
          className: 'number',
          begin: /\b\d+(\.\d+)?([eE][+-]?\d+)?/,
          relevance: 0
        }
      ]
    },
    html: {
      name: 'HTML',
      aliases: ['xhtml'],
      case_insensitive: true,
      contains: [
        {
          className: 'tag',
          begin: /<\/?[a-zA-Z][a-zA-Z0-9]*>/,
          contains: [
            {
              className: 'name',
              begin: /[a-zA-Z][a-zA-Z0-9]*/
            },
            {
              className: 'attribute',
              begin: /[a-zA-Z-][a-zA-Z0-9_-]*=/,
              contains: [
                {
                  className: 'string',
                  begin: /"/,
                  end: /"/
                }
              ]
            }
          ]
        },
        {
          className: 'comment',
          begin: /<!--/,
          end: /-->/
        }
      ]
    },
    json: {
      name: 'JSON',
      contains: [
        {
          className: 'string',
          begin: /"/,
          end: /"/,
          contains: [{
            begin: /\\./
          }]
        },
        {
          className: 'number',
          begin: /\b\d+(\.\d+)?([eE][+-]?\d+)?/,
          relevance: 0
        },
        {
          className: 'literal',
          begin: /\b(true|false|null)\b/,
          relevance: 0
        }
      ]
    },
    bash: {
      name: 'Bash',
      aliases: ['sh', 'shell'],
      contains: [
        {
          className: 'comment',
          begin: /#/,
          end: /$/
        },
        {
          className: 'string',
          begin: /'/,
          end: /'/,
          contains: [{
            begin: /\\./
          }]
        },
        {
          className: 'string',
          begin: /"/,
          end: /"/,
          contains: [{
            begin: /\\./
          }]
        },
        {
          className: 'function',
          begin: /[a-zA-Z_][a-zA-Z0-9_]*=/,
          end: /$/,
          returnBegin: true
        }
      ]
    }
  };

  function highlight(code, language, ignoreIllegals) {
    if (!language || !DEFAULT_LANGUAGES[language]) {
      return {
        value: code,
        language: undefined,
        relevance: 0,
        illegal: false,
        error: undefined,
        top: undefined
      };
    }

    const lang = DEFAULT_LANGUAGES[language];
    let highlightedCode = code;

    // Simple keyword highlighting
    if (lang.keywords) {
      const keywords = lang.keywords.keyword || '';
      if (keywords) {
        const keywordPattern = new RegExp('\\b(' + keywords.split(' ').join('|') + ')\\b', 'g');
        highlightedCode = highlightedCode.replace(keywordPattern, '<span class="hljs-keyword">$1</span>');
      }
    }

    // Simple string highlighting
    if (lang.contains) {
      lang.contains.forEach(rule => {
        if (rule.className === 'string') {
          highlightedCode = highlightedCode.replace(/(".*?"|'.*?')/g, '<span class="hljs-string">$1</span>');
        } else if (rule.className === 'comment') {
          highlightedCode = highlightedCode.replace(rule.begin, '<span class="hljs-comment">$&');
          if (rule.end) {
            highlightedCode = highlightedCode.replace(rule.end, '$&</span>');
          }
        } else if (rule.className === 'number') {
          highlightedCode = highlightedCode.replace(rule.begin, '<span class="hljs-number">$&</span>');
        }
      });
    }

    return {
      value: highlightedCode,
      language: language,
      relevance: 10,
      illegal: false,
      error: undefined,
      top: undefined
    };
  }

  function highlightAuto(code) {
    const languages = Object.keys(DEFAULT_LANGUAGES);
    let bestMatch = {
      value: code,
      language: undefined,
      relevance: 0
    };

    for (const lang of languages) {
      const result = highlight(code, lang);
      if (result.relevance > bestMatch.relevance) {
        bestMatch = result;
      }
    }

    return bestMatch;
  }

  function getLanguage(name) {
    return DEFAULT_LANGUAGES[name];
  }

  function registerLanguage(name, language) {
    DEFAULT_LANGUAGES[name] = language;
  }

  function configure(options) {
    // Simple configuration handler
    if (options.languages) {
      options.languages.forEach(lang => {
        if (DEFAULT_LANGUAGES[lang]) {
          console.log('Language registered:', lang);
        }
      });
    }
  }

  return {
    highlight,
    highlightAuto,
    getLanguage,
    registerLanguage,
    configure,
    DEFAULT_LANGUAGES,
    deepFreeze
  };
}());

// Export for CommonJS environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = hljs;
} else if (typeof window !== 'undefined') {
  window.hljs = hljs;
}