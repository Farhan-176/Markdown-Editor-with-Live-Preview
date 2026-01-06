// ============================================
// CONFIGURATION & CONSTANTS
// ============================================
const CONFIG = {
    STORAGE_KEY: 'markdown-content',
    THEME_KEY: 'markdown-theme',
    AUTOSAVE_DELAY: 1000, // 1 second debounce
    TOAST_DURATION: 3000, // 3 seconds
};

// Default Markdown content for first-time users
const DEFAULT_MARKDOWN = `# Welcome to Markdown Editor! 🎉

This is a **real-time** Markdown editor with live HTML preview.

## Features ✨

- 🚀 **Real-time Preview** - See your changes instantly
- 💾 **Auto-save** - Your work is saved automatically
- 🎨 **Syntax Highlighting** - Beautiful code blocks
- 🌓 **Dark Mode** - Easy on the eyes
- 📥 **Export** - Download as .md or .html
- 🔒 **XSS Protection** - Safe HTML rendering

## Try It Out!

### Markdown Basics

**Bold text** and *italic text*

> Blockquotes are great for highlighting important information

### Code Examples

Inline code: \`const greeting = "Hello World";\`

Code blocks with syntax highlighting:

\`\`\`javascript
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // Output: 55
\`\`\`

\`\`\`python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
\`\`\`

### Lists

**Unordered List:**
- First item
- Second item
  - Nested item
  - Another nested item
- Third item

**Ordered List:**
1. First step
2. Second step
3. Third step

### Links & Images

[Visit GitHub](https://github.com)

### Tables

| Feature | Status | Priority |
|---------|--------|----------|
| Live Preview | ✅ Done | High |
| Auto-save | ✅ Done | High |
| Export | ✅ Done | Medium |
| Themes | ✅ Done | Low |

### Task Lists

- [x] Set up editor
- [x] Add live preview
- [x] Implement auto-save
- [ ] Add more features
- [ ] Share with friends

---

## Start Writing! ✍️

Clear this text and start creating your own content. Your work will be saved automatically!

**Pro Tip:** Try the dark mode toggle in the header! 🌙
`;

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
    editor: document.getElementById('markdownEditor'),
    preview: document.getElementById('htmlPreview'),
    downloadMd: document.getElementById('downloadMd'),
    exportHtml: document.getElementById('exportHtml'),
    copyHtml: document.getElementById('copyHtml'),
    clearEditor: document.getElementById('clearEditor'),
    themeToggle: document.getElementById('themeToggle'),
    togglePreview: document.getElementById('togglePreview'),
    headerActions: document.querySelector('.header-actions'),
    headerActionsList: document.querySelector('.header-actions-list'),
    headerActionsToggle: document.getElementById('headerActionsToggle'),
    saveStatus: document.getElementById('saveStatus'),
    saveIndicator: document.getElementById('saveIndicator'),
    wordCount: document.getElementById('wordCount'),
    charCount: document.getElementById('charCount'),
    lineCount: document.getElementById('lineCount'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    divider: document.getElementById('divider'),
    templatesBtn: document.getElementById('templatesBtn'),
    templateMenu: document.getElementById('templateMenu'),
    closeTemplates: document.getElementById('closeTemplates'),
    fabDownload: document.getElementById('fabDownload'),
    mobileActionsToggle: document.getElementById('mobileActionsToggle'),
    mobileActionsSheet: document.getElementById('mobileActionsSheet'),
    mobileActionsOverlay: document.getElementById('mobileActionsOverlay'),
    mobileActionsClose: document.getElementById('mobileActionsClose'),
    mobileActionTemplates: document.getElementById('mobileActionTemplates'),
    mobileActionExport: document.getElementById('mobileActionExport'),
    mobileActionCopy: document.getElementById('mobileActionCopy'),
    mobileActionTheme: document.getElementById('mobileActionTheme'),
    mobileActionHelp: document.getElementById('mobileActionHelp'),
    helpBtn: document.getElementById('helpBtn'),
    helpModal: document.getElementById('helpModal'),
    closeHelp: document.getElementById('closeHelp'),
};

// ============================================
// STATE MANAGEMENT
// ============================================
let autosaveTimeout = null;
let currentTheme = localStorage.getItem(CONFIG.THEME_KEY) || 'light';
let appInitialized = false;

// ============================================
// INITIALIZATION
// ============================================
function init() {
    // Prevent double initialization
    if (appInitialized) return;
    appInitialized = true;
    // Verify external libraries are loaded
    if (typeof marked === 'undefined') {
        console.error('❌ marked.js not loaded! Please check your internet connection.');
        elements.preview.innerHTML = '<p style="color: red; padding: 2rem;">Error: marked.js library failed to load. Please refresh the page.</p>';
        return;
    }

    if (typeof DOMPurify === 'undefined') {
        console.error('❌ DOMPurify not loaded! Please check your internet connection.');
        elements.preview.innerHTML = '<p style="color: red; padding: 2rem;">Error: DOMPurify library failed to load. Please refresh the page.</p>';
        return;
    }

    // highlight.js is optional - we'll handle it gracefully if missing
    if (typeof hljs === 'undefined') {
        console.warn('⚠️ highlight.js not loaded. Code syntax highlighting will be disabled.');
    }

    // Configure marked.js for Markdown parsing
    configureMarked();

    // Load saved content or default
    loadContent();

    // Apply saved theme
    applyTheme(currentTheme);

    // Render initial preview
    updatePreview();

    // Update statistics
    updateStats();

    // Attach event listeners
    attachEventListeners();

    // Initialize resizable divider
    initResizableDivider();

    // Initialize help modal
    initializeHelpModal();

    console.log('✅ Markdown Editor initialized successfully');
}

// ============================================
// MARKDOWN CONFIGURATION
// ============================================
function configureMarked() {
    // Configure marked.js options
    marked.setOptions({
        breaks: true, // Convert \n to <br>
        gfm: true, // GitHub Flavored Markdown
        headerIds: true,
        mangle: false,
        pedantic: false,
        sanitize: false, // We'll use DOMPurify for sanitization
        smartLists: true,
        smartypants: true,
        xhtml: false,

        // Custom renderer for code highlighting
        highlight: function (code, lang) {
            // Check if highlight.js is available
            if (typeof hljs === 'undefined') {
                return code; // Return plain code if hljs not loaded
            }

            if (lang && hljs.getLanguage(lang)) {
                try {
                    return hljs.highlight(code, { language: lang }).value;
                } catch (err) {
                    console.error('Highlight.js error:', err);
                    return code;
                }
            }

            try {
                return hljs.highlightAuto(code).value;
            } catch (err) {
                console.error('Highlight.js auto error:', err);
                return code;
            }
        }
    });
}

// ============================================
// CONTENT MANAGEMENT
// ============================================
function loadContent() {
    // Try to load saved content from localStorage
    const savedContent = localStorage.getItem(CONFIG.STORAGE_KEY);

    if (savedContent) {
        elements.editor.value = savedContent;
        console.log('📂 Loaded saved content from localStorage');
    } else {
        // Load default demo content
        elements.editor.value = DEFAULT_MARKDOWN;
        console.log('📝 Loaded default demo content');
    }
}

function saveContent() {
    const content = elements.editor.value;

    try {
        // Save to localStorage
        localStorage.setItem(CONFIG.STORAGE_KEY, content);

        // Update save status
        updateSaveStatus('saved');

        console.log('💾 Content saved to localStorage');
    } catch (error) {
        console.error('❌ Failed to save content:', error);
        updateSaveStatus('error');
        showToast('Failed to save content');
    }
}

function debouncedSave() {
    // Clear existing timeout
    if (autosaveTimeout) {
        clearTimeout(autosaveTimeout);
    }

    // Update save status to "saving"
    updateSaveStatus('saving');

    // Set new timeout for auto-save
    autosaveTimeout = setTimeout(() => {
        saveContent();
    }, CONFIG.AUTOSAVE_DELAY);
}

// ============================================
// MARKDOWN PROCESSING & RENDERING
// ============================================
function updatePreview() {
    const markdownText = elements.editor.value;

    try {
        // Step 1: Parse Markdown to HTML using marked.js
        const rawHtml = marked.parse(markdownText);

        // Step 2: Sanitize HTML using DOMPurify to prevent XSS attacks
        // This is CRITICAL for security - never skip this step!
        const sanitizedHtml = DOMPurify.sanitize(rawHtml, {
            ALLOWED_TAGS: [
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
                'p', 'br', 'hr',
                'strong', 'em', 'u', 's', 'code', 'pre',
                'a', 'img',
                'ul', 'ol', 'li',
                'blockquote',
                'table', 'thead', 'tbody', 'tr', 'th', 'td',
                'div', 'span',
            ],
            ALLOWED_ATTR: [
                'href', 'src', 'alt', 'title',
                'class', 'id',
                'target', 'rel',
            ],
            ALLOW_DATA_ATTR: false,
        });

        // Step 3: Inject sanitized HTML into preview pane
        elements.preview.innerHTML = sanitizedHtml;

        // Step 4: Re-highlight code blocks (highlight.js doesn't auto-detect after DOM injection)
        // Only if highlight.js is available
        if (typeof hljs !== 'undefined') {
            elements.preview.querySelectorAll('pre code').forEach((block) => {
                hljs.highlightElement(block);
            });
        }

    } catch (error) {
        console.error('❌ Error rendering preview:', error);
        elements.preview.innerHTML = '<p style="color: var(--color-danger);">Error rendering preview. Please check your Markdown syntax.</p>';
    }
}

// ============================================
// STATISTICS
// ============================================
function updateStats() {
    const text = elements.editor.value;

    // Word count (split by whitespace, filter empty strings)
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    elements.wordCount.textContent = words.length;

    // Character count
    elements.charCount.textContent = text.length;

    // Line count
    const lines = text.split('\n').length;
    elements.lineCount.textContent = lines;
}

// ============================================
// SAVE STATUS INDICATOR
// ============================================
function updateSaveStatus(status) {
    const indicator = elements.saveIndicator;
    const statusText = elements.saveStatus;

    // Remove all status classes
    indicator.classList.remove('saving', 'saved', 'error');

    switch (status) {
        case 'saving':
            indicator.classList.add('saving');
            statusText.textContent = 'Saving...';
            break;
        case 'saved':
            indicator.classList.add('saved');
            statusText.textContent = 'Saved';
            break;
        case 'error':
            indicator.classList.add('error');
            statusText.textContent = 'Error';
            break;
    }
}

// ============================================
// EXPORT FUNCTIONALITY
// ============================================
function downloadMarkdown() {
    const content = elements.editor.value;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const filename = `markdown-${Date.now()}.md`;

    downloadFile(url, filename);
    showToast('Markdown file downloaded!');
}

function exportHtml() {
    const markdownText = elements.editor.value;

    // Parse and sanitize
    const rawHtml = marked.parse(markdownText);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    // Create complete HTML document
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Markdown</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            color: #333;
        }
        code {
            background: #f4f4f4;
            padding: 0.2em 0.4em;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
        }
        pre {
            background: #f4f4f4;
            padding: 1rem;
            border-radius: 5px;
            overflow-x: auto;
        }
        pre code {
            background: none;
            padding: 0;
        }
        blockquote {
            border-left: 4px solid #ddd;
            padding-left: 1rem;
            color: #666;
            font-style: italic;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 0.5rem;
            text-align: left;
        }
        th {
            background: #f4f4f4;
        }
        img {
            max-width: 100%;
            height: auto;
        }
    </style>
</head>
<body>
${sanitizedHtml}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const filename = `markdown-export-${Date.now()}.html`;

    downloadFile(url, filename);
    showToast('HTML file exported!');
}

function copyHtmlToClipboard() {
    const markdownText = elements.editor.value;

    // Parse and sanitize
    const rawHtml = marked.parse(markdownText);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    // Copy to clipboard
    navigator.clipboard.writeText(sanitizedHtml)
        .then(() => {
            showToast('HTML copied to clipboard!');
        })
        .catch(err => {
            console.error('Failed to copy:', err);
            showToast('Failed to copy HTML');
        });
}

function downloadFile(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ============================================
// THEME MANAGEMENT
// ============================================
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem(CONFIG.THEME_KEY, theme);
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    showToast(`${newTheme === 'dark' ? '🌙' : '☀️'} ${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode activated`);
}

// ============================================
// UI INTERACTIONS
// ============================================
function clearEditor() {
    if (confirm('Are you sure you want to clear all content? This cannot be undone.')) {
        elements.editor.value = '';
        updatePreview();
        updateStats();
        saveContent();
        showToast('Editor cleared');
    }
}

function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');

    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, CONFIG.TOAST_DURATION);
}

// ============================================
// RESIZABLE DIVIDER
// ============================================
function initResizableDivider() {
    const divider = elements.divider;
    const editorPane = document.querySelector('.editor-pane');
    const previewPane = document.querySelector('.preview-pane');
    const container = document.querySelector('.editor-container');

    let isResizing = false;
    let activePointerId = null;

    const getOrientation = () => {
        const direction = window.getComputedStyle(container).flexDirection;
        return direction === 'column' ? 'vertical' : 'horizontal';
    };

    const handleResize = (clientX, clientY) => {
        const orientation = getOrientation();
        const containerRect = container.getBoundingClientRect();

        if (orientation === 'horizontal') {
            const offsetX = clientX - containerRect.left;
            const percentage = (offsetX / containerRect.width) * 100;

            if (percentage > 20 && percentage < 80) {
                editorPane.style.flex = `0 0 ${percentage}%`;
                previewPane.style.flex = `0 0 ${100 - percentage}%`;
            }
        } else {
            const offsetY = clientY - containerRect.top;
            const percentage = (offsetY / containerRect.height) * 100;

            if (percentage > 20 && percentage < 80) {
                editorPane.style.flex = `0 0 ${percentage}%`;
                previewPane.style.flex = `0 0 ${100 - percentage}%`;
            }
        }
    };

    const stopResize = () => {
        if (!isResizing) return;
        isResizing = false;

        if (activePointerId !== null) {
            divider.releasePointerCapture(activePointerId);
            activePointerId = null;
        }

        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    };

    divider.addEventListener('pointerdown', (e) => {
        isResizing = true;
        activePointerId = e.pointerId;
        divider.setPointerCapture(activePointerId);

        const orientation = getOrientation();
        document.body.style.cursor = orientation === 'horizontal' ? 'col-resize' : 'row-resize';
        document.body.style.userSelect = 'none';
    });

    divider.addEventListener('pointermove', (e) => {
        if (!isResizing || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        handleResize(e.clientX, e.clientY);
    });

    ['pointerup', 'pointercancel', 'pointerleave'].forEach(eventName => {
        divider.addEventListener(eventName, stopResize);
    });

    window.addEventListener('pointerup', stopResize);
    window.addEventListener('resize', () => {
        if (!isResizing) {
            document.body.style.cursor = '';
        }
    });
}

// ============================================
// TEMPLATE FUNCTIONALITY
// ============================================
function toggleTemplateMenu() {
    console.log('🔍 toggleTemplateMenu called');
    console.log('📋 templateMenu element:', elements.templateMenu);
    console.log('📋 templateMenu classes before:', elements.templateMenu?.className);
    console.log('📋 templateMenu display before:', window.getComputedStyle(elements.templateMenu).display);

    elements.templateMenu.classList.toggle('hidden');

    console.log('📋 templateMenu classes after:', elements.templateMenu?.className);
    console.log('📋 templateMenu display after:', window.getComputedStyle(elements.templateMenu).display);
    console.log('📋 templateMenu has hidden class:', elements.templateMenu.classList.contains('hidden'));
}

function closeTemplateMenu() {
    elements.templateMenu.classList.add('hidden');
}

function insertTemplate(templateId) {
    const template = TEMPLATES[templateId];

    if (!template) {
        console.error('Template not found:', templateId);
        showToast('Template not found');
        return;
    }

    // Ask for confirmation if editor has content
    if (elements.editor.value.trim() &&
        !confirm('This will replace your current content. Continue?')) {
        closeTemplateMenu();
        return;
    }

    // Insert template
    elements.editor.value = template;

    // Update UI
    updatePreview();
    updateStats();
    saveContent();
    closeTemplateMenu();

    // Focus editor
    elements.editor.focus();

    // Show success message
    const templateName = document.querySelector(`[data-template="${templateId}"] .template-name`).textContent;
    showToast(`✨ ${templateName} inserted!`);
}

// ============================================
// EVENT LISTENERS
// ============================================
function attachEventListeners() {
    // Editor input - live preview and auto-save
    elements.editor.addEventListener('input', () => {
        updatePreview();
        updateStats();
        debouncedSave();
    });

    // Export buttons
    elements.downloadMd.addEventListener('click', downloadMarkdown);
    elements.exportHtml.addEventListener('click', exportHtml);
    elements.copyHtml.addEventListener('click', copyHtmlToClipboard);
    if (elements.fabDownload) {
        elements.fabDownload.addEventListener('click', downloadMarkdown);
    }

    // Mobile actions sheet
    const openMobileActions = () => {
        if (!elements.mobileActionsSheet) return;
        elements.mobileActionsSheet.classList.add('open');
        elements.mobileActionsSheet.setAttribute('aria-hidden', 'false');
    };

    const closeMobileActions = () => {
        if (!elements.mobileActionsSheet) return;
        elements.mobileActionsSheet.classList.remove('open');
        elements.mobileActionsSheet.setAttribute('aria-hidden', 'true');
    };

    if (elements.mobileActionsToggle) {
        elements.mobileActionsToggle.addEventListener('click', openMobileActions);
    }
    if (elements.mobileActionsClose) {
        elements.mobileActionsClose.addEventListener('click', closeMobileActions);
    }
    if (elements.mobileActionsOverlay) {
        elements.mobileActionsOverlay.addEventListener('click', closeMobileActions);
    }
    if (elements.mobileActionTemplates) {
        console.log('✅ Templates button event listener attached');
        elements.mobileActionTemplates.addEventListener('click', (e) => {
            console.log('🔘 Templates button clicked');
            e.stopPropagation();
            closeMobileActions();
            // Use helper function that manages the click-outside handler
            setTimeout(() => {
                window.openTemplateMenuFromMobile();
                console.log('📋 Template menu toggled');
            }, 100);
        });
    } else {
        console.error('❌ mobileActionTemplates element not found');
    }
    if (elements.mobileActionExport) {
        console.log('✅ Export button event listener attached');
        elements.mobileActionExport.addEventListener('click', () => {
            console.log('🔘 Export button clicked');
            closeMobileActions();
            setTimeout(() => {
                exportHtml();
            }, 100);
        });
    } else {
        console.error('❌ mobileActionExport element not found');
    }
    if (elements.mobileActionCopy) {
        console.log('✅ Copy button event listener attached');
        elements.mobileActionCopy.addEventListener('click', () => {
            console.log('🔘 Copy button clicked');
            closeMobileActions();
            setTimeout(() => {
                copyHtmlToClipboard();
            }, 100);
        });
    } else {
        console.error('❌ mobileActionCopy element not found');
    }
    if (elements.mobileActionTheme) {
        console.log('✅ Theme button event listener attached');
        elements.mobileActionTheme.addEventListener('click', () => {
            console.log('🔘 Theme button clicked');
            closeMobileActions();
            setTimeout(() => {
                toggleTheme();
            }, 100);
        });
    } else {
        console.error('❌ mobileActionTheme element not found');
    }
    if (elements.mobileActionHelp) {
        console.log('✅ Help button event listener attached');
        elements.mobileActionHelp.addEventListener('click', (e) => {
            console.log('🔘 Help button clicked');
            e.stopPropagation(); // Prevent any event bubbling issues
            closeMobileActions();
            // Wait for mobile sheet to close before opening help modal
            setTimeout(() => {
                elements.helpModal.classList.remove('hidden');
                loadHelpContent('quickstart');
                console.log('📘 Help modal opened');
            }, 100);
        });
    } else {
        console.error('❌ mobileActionHelp element not found');
    }

    // UI controls
    elements.clearEditor.addEventListener('click', clearEditor);
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Mobile actions toggle
    if (elements.headerActionsToggle && elements.headerActionsList && elements.headerActions) {
        elements.headerActionsToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = elements.headerActionsList.classList.toggle('open');
            elements.headerActions.classList.toggle('open', isOpen);
            elements.headerActionsToggle.setAttribute('aria-expanded', String(isOpen));
            elements.headerActionsList.style.display = isOpen ? 'grid' : '';
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!elements.headerActions.contains(e.target)) {
                elements.headerActionsList.classList.remove('open');
                elements.headerActions.classList.remove('open');
                elements.headerActionsList.style.display = '';
                elements.headerActionsToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Template functionality
    elements.templatesBtn.addEventListener('click', toggleTemplateMenu);
    elements.closeTemplates.addEventListener('click', closeTemplateMenu);

    // Template item clicks
    document.querySelectorAll('.template-item').forEach(item => {
        item.addEventListener('click', () => {
            const templateId = item.getAttribute('data-template');
            insertTemplate(templateId);
        });
    });

    // Close template menu when clicking outside
    let ignoreNextOutsideClick = false;

    // Helper to open template menu from mobile
    window.openTemplateMenuFromMobile = function () {
        ignoreNextOutsideClick = true;
        toggleTemplateMenu();
        // Reset flag after a delay
        setTimeout(() => {
            ignoreNextOutsideClick = false;
        }, 300);
    };

    document.addEventListener('click', (e) => {
        if (ignoreNextOutsideClick) {
            return;
        }

        if (!e.target.closest('.template-dropdown') && !e.target.closest('#templateMenu')) {
            closeTemplateMenu();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + S: Save
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            saveContent();
            showToast('Content saved!');
        }

        // Ctrl/Cmd + D: Download Markdown
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            downloadMarkdown();
        }

        // Ctrl/Cmd + E: Export HTML
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            exportHtml();
        }

        // Ctrl/Cmd + K: Clear editor
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            clearEditor();
        }
    });

    // Auto-save before page unload
    window.addEventListener('beforeunload', () => {
        saveContent();
    });
}

// ============================================
// START APPLICATION
// ============================================
// Wait for DOM and external libraries to load
function startApp() {
    // Small delay to ensure external scripts are fully loaded
    setTimeout(init, 100);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else if (document.readyState === 'interactive' || document.readyState === 'complete') {
    startApp();
}

// Fallback: ensure initialization happens after window load
window.addEventListener('load', function () {
    // Only init if not already initialized
    if (!elements.editor.value) {
        init();
    }
});


// ============================================
// HELP MODAL SYSTEM
// ============================================

// Initialize help modal functionality
function initializeHelpModal() {
    // Help button click
    elements.helpBtn.addEventListener('click', () => {
        elements.helpModal.classList.remove('hidden');
        loadHelpContent('quickstart');
    });

    // Close button click
    elements.closeHelp.addEventListener('click', () => {
        elements.helpModal.classList.add('hidden');
    });

    // Click outside to close
    elements.helpModal.addEventListener('click', (e) => {
        if (e.target === elements.helpModal) {
            elements.helpModal.classList.add('hidden');
        }
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !elements.helpModal.classList.contains('hidden')) {
            elements.helpModal.classList.add('hidden');
        }
    });

    // Tab switching
    const helpTabs = document.querySelectorAll('.help-tab');
    helpTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            // Update active tab
            helpTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Load content
            loadHelpContent(targetTab);
        });
    });
}

function loadHelpContent(tabName) {
    // Hide all content
    const allContent = document.querySelectorAll('.help-tab-content');
    allContent.forEach(content => content.classList.remove('active'));

    // Show selected content
    const targetContent = document.getElementById(tabName);
    if (targetContent && helpContent[tabName]) {
        targetContent.innerHTML = helpContent[tabName];
        targetContent.classList.add('active');
    }
}
