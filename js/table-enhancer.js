/**
 * Table Enhancement Module
 * Handles advanced table processing, styling, and interactivity
 */

class TableEnhancer {
    constructor() {
        this.tableStyles = new Map();
        this.initializeTableStyles();
    }

    /**
     * Initialize available table styles
     */
    initializeTableStyles() {
        this.tableStyles.set('default', {
            name: '默认样式',
            description: '简洁的表格样式',
            class: 'table-default'
        });

        this.tableStyles.set('striped', {
            name: '条纹样式',
            description: '交替行颜色的条纹表格',
            class: 'table-striped'
        });

        this.tableStyles.set('bordered', {
            name: '边框样式',
            description: '带完整边框的表格',
            class: 'table-bordered'
        });

        this.tableStyles.set('hover', {
            name: '悬停样式',
            description: '行悬停高亮效果',
            class: 'table-hover'
        });

        this.tableStyles.set('compact', {
            name: '紧凑样式',
            description: '紧凑间距的表格',
            class: 'table-compact'
        });

        this.tableStyles.set('modern', {
            name: '现代样式',
            description: '现代设计风格的表格',
            class: 'table-modern'
        });
    }

    /**
     * Get all available table styles
     */
    getTableStyles() {
        return Array.from(this.tableStyles.values());
    }

    /**
     * Process and enhance tables in HTML content
     */
    enhanceTables(htmlContent, options = {}) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;

        const tables = tempDiv.querySelectorAll('table');
        tables.forEach((table, index) => {
            this.enhanceSingleTable(table, index, options);
        });

        return tempDiv.innerHTML;
    }

    /**
     * Enhance a single table with advanced features
     */
    enhanceSingleTable(table, index, options = {}) {
        const tableId = `table-${index}-${Date.now()}`;
        table.id = tableId;
        table.className = this.applyTableStyles(table, options);

        // Add responsive wrapper
        this.addResponsiveWrapper(table);

        // Process table structure
        this.processTableStructure(table);

        // Add interactivity if enabled
        if (options.enableInteractivity !== false) {
            this.addTableInteractivity(table);
        }

        // Add accessibility features
        this.addTableAccessibility(table);

        // Add advanced features
        this.addAdvancedFeatures(table, options);
    }

    /**
     * Apply CSS styles to table
     */
    applyTableStyles(table, options = {}) {
        const style = options.style || 'default';
        const styleConfig = this.tableStyles.get(style) || this.tableStyles.get('default');
        
        let classes = ['enhanced-table', styleConfig.class];
        
        // Add additional style classes
        if (options.striped) classes.push('table-striped');
        if (options.bordered) classes.push('table-bordered');
        if (options.hover) classes.push('table-hover');
        if (options.compact) classes.push('table-compact');

        return classes.join(' ');
    }

    /**
     * Add responsive wrapper for mobile compatibility
     */
    addResponsiveWrapper(table) {
        const wrapper = document.createElement('div');
        wrapper.className = 'table-responsive';
        wrapper.style.overflowX = 'auto';
        wrapper.style.webkitOverflowScrolling = 'touch';
        
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    }

    /**
     * Process and enhance table structure
     */
    processTableStructure(table) {
        const rows = table.querySelectorAll('tr');
        const hasHeader = table.querySelector('thead') || table.querySelector('th');
        
        // Add proper semantic structure if missing
        if (!table.querySelector('thead') && hasHeader) {
            const thead = document.createElement('thead');
            const firstRow = table.querySelector('tr');
            if (firstRow && firstRow.querySelector('th')) {
                thead.appendChild(firstRow.cloneNode(true));
                firstRow.parentNode.removeChild(firstRow);
                table.insertBefore(thead, table.firstChild);
            }
        }

        // Ensure proper tbody structure
        if (!table.querySelector('tbody')) {
            const tbody = document.createElement('tbody');
            const bodyRows = Array.from(table.querySelectorAll('tr')).filter(row => 
                row.parentNode.tagName !== 'THEAD'
            );
            bodyRows.forEach(row => tbody.appendChild(row));
            table.appendChild(tbody);
        }

        // Process colspans and rowspans
        this.processCellSpans(table);

        // Add sorting capabilities to headers
        this.addHeaderSorting(table);
    }

    /**
     * Process colspan and rowspan attributes
     */
    processCellSpans(table) {
        const cells = table.querySelectorAll('td[colspan], td[rowspan], th[colspan], th[rowspan]');
        cells.forEach(cell => {
            const colspan = parseInt(cell.getAttribute('colspan') || '1');
            const rowspan = parseInt(cell.getAttribute('rowspan') || '1');
            
            if (colspan > 1 || rowspan > 1) {
                cell.classList.add('merged-cell');
                cell.setAttribute('data-colspan', colspan);
                cell.setAttribute('data-rowspan', rowspan);
            }
        });
    }

    /**
     * Add sorting functionality to table headers
     */
    addHeaderSorting(table) {
        const headers = table.querySelectorAll('th');
        headers.forEach((header, index) => {
            if (!header.querySelector('.sort-icon')) {
                header.style.cursor = 'pointer';
                header.classList.add('sortable-header');
                header.setAttribute('data-sort-column', index);
                
                // Add sort icon
                const sortIcon = document.createElement('span');
                sortIcon.className = 'sort-icon';
                sortIcon.innerHTML = ' ↕';
                sortIcon.style.marginLeft = '4px';
                sortIcon.style.fontSize = '12px';
                sortIcon.style.opacity = '0.5';
                header.appendChild(sortIcon);
                
                // Add click handler
                header.addEventListener('click', () => {
                    this.sortTable(table, index);
                });
            }
        });
    }

    /**
     * Sort table by column
     */
    sortTable(table, columnIndex) {
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const header = table.querySelectorAll('th')[columnIndex];
        const currentSort = header.getAttribute('data-sort-direction') || 'asc';
        const newSort = currentSort === 'asc' ? 'desc' : 'asc';
        
        // Update sort direction
        header.setAttribute('data-sort-direction', newSort);
        
        // Update sort icons
        table.querySelectorAll('.sort-icon').forEach(icon => {
            icon.innerHTML = ' ↕';
            icon.style.opacity = '0.5';
        });
        
        const currentIcon = header.querySelector('.sort-icon');
        currentIcon.innerHTML = newSort === 'asc' ? ' ↑' : ' ↓';
        currentIcon.style.opacity = '1';
        
        // Sort rows
        rows.sort((a, b) => {
            const aValue = a.cells[columnIndex]?.textContent.trim() || '';
            const bValue = b.cells[columnIndex]?.textContent.trim() || '';
            
            // Try numeric sort first
            const aNum = parseFloat(aValue);
            const bNum = parseFloat(bValue);
            
            if (!isNaN(aNum) && !isNaN(bNum)) {
                return newSort === 'asc' ? aNum - bNum : bNum - aNum;
            }
            
            // String sort
            return newSort === 'asc' ? 
                aValue.localeCompare(bValue) : 
                bValue.localeCompare(aValue);
        });
        
        // Reorder rows
        rows.forEach(row => tbody.appendChild(row));
    }

    /**
     * Add table interactivity features
     */
    addTableInteractivity(table) {
        // Row hover effects
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                row.classList.add('row-hover');
            });
            row.addEventListener('mouseleave', () => {
                row.classList.remove('row-hover');
            });
        });

        // Cell selection for copy
        this.addCellSelection(table);
    }

    /**
     * Add cell selection functionality
     */
    addCellSelection(table) {
        const cells = table.querySelectorAll('td, th');
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectCellRange(cell, table);
            });
        });
    }

    /**
     * Select cell range for copying
     */
    selectCellRange(cell, table) {
        // Clear previous selection
        table.querySelectorAll('.cell-selected').forEach(c => {
            c.classList.remove('cell-selected');
        });
        
        // Add selection class
        cell.classList.add('cell-selected');
    }

    /**
     * Add accessibility features to table
     */
    addTableAccessibility(table) {
        // Add role attributes
        table.setAttribute('role', 'table');
        
        // Add caption if missing
        if (!table.querySelector('caption')) {
            const caption = document.createElement('caption');
            caption.textContent = `表格 ${table.id.replace('table-', '')}`;
            caption.style.position = 'absolute';
            caption.style.left = '-9999px';
            table.insertBefore(caption, table.firstChild);
        }

        // Add scope attributes to headers
        const headers = table.querySelectorAll('th');
        headers.forEach(header => {
            if (!header.getAttribute('scope')) {
                header.setAttribute('scope', 'col');
            }
        });
    }

    /**
     * Add advanced table features
     */
    addAdvancedFeatures(table, options = {}) {
        // Add search/filter functionality
        if (options.enableSearch) {
            this.addTableSearch(table);
        }

        // Add pagination for large tables
        if (options.enablePagination && this.isLargeTable(table)) {
            this.addTablePagination(table);
        }

        // Add export functionality
        if (options.enableExport) {
            this.addTableExport(table);
        }

        // Add column visibility toggle
        if (options.enableColumnToggle) {
            this.addColumnToggle(table);
        }
    }

    /**
     * Check if table is large (more than 10 rows)
     */
    isLargeTable(table) {
        const rows = table.querySelectorAll('tbody tr');
        return rows.length > 10;
    }

    /**
     * Add search/filter functionality
     */
    addTableSearch(table) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'table-search-container';
        
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = '搜索表格内容...';
        searchInput.className = 'table-search-input';
        
        searchInput.addEventListener('input', (e) => {
            this.filterTable(table, e.target.value);
        });
        
        searchContainer.appendChild(searchInput);
        table.parentNode.insertBefore(searchContainer, table);
    }

    /**
     * Filter table rows based on search term
     */
    filterTable(table, searchTerm) {
        const rows = table.querySelectorAll('tbody tr');
        const term = searchTerm.toLowerCase();
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(term)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    /**
     * Add pagination functionality
     */
    addTablePagination(table) {
        const pagination = document.createElement('div');
        pagination.className = 'table-pagination';
        
        const rows = Array.from(table.querySelectorAll('tbody tr'));
        const rowsPerPage = 10;
        let currentPage = 1;
        
        const showPage = (page) => {
            const start = (page - 1) * rowsPerPage;
            const end = start + rowsPerPage;
            
            rows.forEach((row, index) => {
                row.style.display = (index >= start && index < end) ? '' : 'none';
            });
        };
        
        // Add navigation buttons
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '上一页';
        prevBtn.className = 'pagination-btn prev';
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentPage);
            }
        });
        
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '下一页';
        nextBtn.className = 'pagination-btn next';
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(rows.length / rowsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                showPage(currentPage);
            }
        });
        
        pagination.appendChild(prevBtn);
        pagination.appendChild(nextBtn);
        table.parentNode.appendChild(pagination);
        
        // Show first page
        showPage(1);
    }

    /**
     * Add export functionality
     */
    addTableExport(table) {
        const exportContainer = document.createElement('div');
        exportContainer.className = 'table-export-container';
        
        const exportBtn = document.createElement('button');
        exportBtn.textContent = '导出表格';
        exportBtn.className = 'table-export-btn';
        exportBtn.addEventListener('click', () => {
            this.exportTable(table);
        });
        
        exportContainer.appendChild(exportBtn);
        table.parentNode.insertBefore(exportContainer, table);
    }

    /**
     * Export table data
     */
    exportTable(table) {
        const rows = Array.from(table.querySelectorAll('tr'));
        const csvData = rows.map(row => {
            const cells = Array.from(row.querySelectorAll('td, th'));
            return cells.map(cell => {
                const text = cell.textContent.replace(/"/g, '""');
                return `"${text}"`;
            }).join(',');
        }).join('\n');
        
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `table-${table.id}.csv`;
        link.click();
    }

    /**
     * Add column visibility toggle
     */
    addColumnToggle(table) {
        const headers = table.querySelectorAll('th');
        const toggleContainer = document.createElement('div');
        toggleContainer.className = 'column-toggle-container';
        
        headers.forEach((header, index) => {
            const toggleLabel = document.createElement('label');
            toggleLabel.className = 'column-toggle-label';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = true;
            checkbox.addEventListener('change', (e) => {
                this.toggleColumn(table, index, e.target.checked);
            });
            
            const labelText = document.createElement('span');
            labelText.textContent = header.textContent;
            
            toggleLabel.appendChild(checkbox);
            toggleLabel.appendChild(labelText);
            toggleContainer.appendChild(toggleLabel);
        });
        
        table.parentNode.insertBefore(toggleContainer, table);
    }

    /**
     * Toggle column visibility
     */
    toggleColumn(table, columnIndex, visible) {
        const rows = table.querySelectorAll('tr');
        rows.forEach(row => {
            const cell = row.cells[columnIndex];
            if (cell) {
                cell.style.display = visible ? '' : 'none';
            }
        });
    }

    /**
     * Process markdown table syntax enhancements
     */
    enhanceMarkdownTable(markdown) {
        // Process alignment syntax
        let enhancedMarkdown = markdown.replace(/\|(.+)\|/g, (match, content) => {
            // Process alignment indicators
            return content.split('|').map(cell => {
                const trimmed = cell.trim();
                if (trimmed.startsWith(':') && trimmed.endsWith(':')) {
                    return `<td align="center">${trimmed.substring(1, trimmed.length - 1)}</td>`;
                } else if (trimmed.endsWith(':')) {
                    return `<td align="right">${trimmed.substring(0, trimmed.length - 1)}</td>`;
                } else {
                    return `<td>${trimmed}</td>`;
                }
            }).join('');
        });

        return enhancedMarkdown;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TableEnhancer;
} else if (typeof window !== 'undefined') {
    window.TableEnhancer = TableEnhancer;
}