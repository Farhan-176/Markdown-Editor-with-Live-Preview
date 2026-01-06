// Help Modal Content
const helpContent = {
    quickstart: `
        <h1>🚀 Quick Start</h1>
        
        <h2>What is This?</h2>
        <p>A <strong>free, powerful text editor</strong> that helps you write beautiful documents using simple formatting called <strong>Markdown</strong>.</p>
        
        <hr>
        
        <h2>⚡ Try It in 30 Seconds</h2>
        
        <h3>Step 1: Type This</h3>
        <pre><code># My First Document

This is **bold** and this is *italic*.

## My List
- Coffee ☕
- Code 💻
- Repeat 🔁</code></pre>
        
        <h3>Step 2: Look Right →</h3>
        <p>See your formatted text appear instantly in the preview pane!</p>
        
        <h3>Step 3: It's Auto-Saved!</h3>
        <p>Your work is saved automatically to your browser. Close and reopen - it's still here!</p>
        
        <hr>
        
        <h2>🎯 Pro Tips</h2>
        <ul>
            <li><strong>Start with Templates:</strong> Click the "Templates" button to use professional pre-made documents</li>
            <li><strong>Switch Themes:</strong> Click the 🌙/☀️ icon to toggle dark/light mode</li>
            <li><strong>Resize Panes:</strong> Drag the middle divider to adjust editor/preview sizes</li>
            <li><strong>Keyboard Shortcuts:</strong> Press <code>Ctrl/Cmd + S</code> to download your work</li>
        </ul>
        
        <hr>
        
        <h2>📥 Save Your Work</h2>
        <p><strong>Three ways to export:</strong></p>
        <ol>
            <li><strong>Download Markdown (.md)</strong> - Plain text you can edit anywhere</li>
            <li><strong>Download HTML (.html)</strong> - Beautiful formatted webpage</li>
            <li><strong>Copy HTML</strong> - Paste into emails, websites, etc.</li>
        </ol>
        
        <hr>
        
        <h2>📚 Need More Help?</h2>
        <ul>
            <li>Click the <strong>"📝 Markdown Syntax"</strong> tab above to learn formatting</li>
            <li>Click the <strong>"📑 Templates"</strong> tab to explore 33+ professional templates</li>
            <li>Click the <strong>"💾 Export"</strong> tab for detailed export instructions</li>
        </ul>
    `,
    
    syntax: `
        <h1>📝 Markdown Syntax Guide</h1>
        
        <h2>Headers</h2>
        <pre><code># H1 - Main Title
## H2 - Section
### H3 - Subsection
#### H4 - Sub-subsection</code></pre>
        
        <h2>Text Formatting</h2>
        <table>
            <tr><th>You Type</th><th>You Get</th></tr>
            <tr><td><code>**Bold text**</code></td><td><strong>Bold text</strong></td></tr>
            <tr><td><code>*Italic text*</code></td><td><em>Italic text</em></td></tr>
            <tr><td><code>***Bold italic***</code></td><td><strong><em>Bold italic</em></strong></td></tr>
            <tr><td><code>~~Strikethrough~~</code></td><td><del>Strikethrough</del></td></tr>
            <tr><td><code>\`code\`</code></td><td><code>code</code></td></tr>
        </table>
        
        <h2>Lists</h2>
        
        <h3>Unordered List</h3>
        <pre><code>- Item 1
- Item 2
  - Sub-item 2.1
  - Sub-item 2.2
- Item 3</code></pre>
        
        <h3>Ordered List</h3>
        <pre><code>1. First item
2. Second item
3. Third item</code></pre>
        
        <h3>Checklist</h3>
        <pre><code>- [ ] Incomplete task
- [x] Completed task</code></pre>
        
        <h2>Links & Images</h2>
        <pre><code>[Link text](https://example.com)
![Image alt text](image-url.jpg)</code></pre>
        
        <h2>Code Blocks</h2>
        <p><strong>Inline code:</strong> Wrap in backticks <code>\`code\`</code></p>
        <p><strong>Code block:</strong> Use triple backticks with language</p>
        <pre><code>\`\`\`javascript
function hello() {
    console.log("Hello!");
}
\`\`\`</code></pre>
        
        <h2>Tables</h2>
        <pre><code>| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |</code></pre>
        
        <h2>Quotes & Horizontal Lines</h2>
        <pre><code>> This is a quote

---  (horizontal line)</code></pre>
        
        <h2>⚠️ Common Mistakes</h2>
        <ul>
            <li>❌ <code>#Header</code> → ✅ <code># Header</code> (needs space after #)</li>
            <li>❌ Starting list without blank line above</li>
            <li>❌ <code>| Table</code> → ✅ <code>| Table |</code> (needs pipes at both ends)</li>
        </ul>
        
        <h2>🎨 Keyboard Shortcuts</h2>
        <table>
            <tr><th>Shortcut</th><th>Action</th></tr>
            <tr><td><code>Ctrl/Cmd + S</code></td><td>Download Markdown</td></tr>
            <tr><td><code>Ctrl/Cmd + /</code></td><td>Toggle theme</td></tr>
        </table>
    `,
    
    templates: `
        <h1>📑 Professional Templates</h1>
        
        <h2>What Are Templates?</h2>
        <p>Templates are <strong>pre-written document structures</strong> that save you time. Instead of starting from scratch, you get a professional format you can fill in!</p>
        
        <h2>How to Use Templates</h2>
        <ol>
            <li>Click the <strong>"Templates"</strong> button in the top toolbar</li>
            <li>Browse through 11 categories with 33+ templates</li>
            <li>Click any template name to insert it</li>
            <li>Replace <code>[placeholder text]</code> with your information</li>
            <li>Customize as needed and export!</li>
        </ol>
        
        <h2>📊 Template Categories</h2>
        
        <div class="help-grid">
            <div class="help-card">
                <h4>📊 Business (3)</h4>
                <ul>
                    <li>Meeting Notes</li>
                    <li>Project Brief</li>
                    <li>Sprint Planning</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>📈 Reports & Updates (3)</h4>
                <ul>
                    <li>Status Report</li>
                    <li>1-on-1 Meeting</li>
                    <li>Retrospective</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>💼 Business Documents (3)</h4>
                <ul>
                    <li>Proposal</li>
                    <li>Decision Document</li>
                    <li>Performance Review</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>🎯 Planning & Strategy (4)</h4>
                <ul>
                    <li>PRD</li>
                    <li>SWOT Analysis</li>
                    <li>QBR</li>
                    <li>Roadmap</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>👥 HR & People (3)</h4>
                <ul>
                    <li>Job Description</li>
                    <li>Onboarding</li>
                    <li>Interview Guide</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>⚙️ Operations (4)</h4>
                <ul>
                    <li>Incident Report</li>
                    <li>Risk Assessment</li>
                    <li>Change Request</li>
                    <li>SOP</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>💰 Business Operations (5)</h4>
                <ul>
                    <li>Invoice</li>
                    <li>Budget Plan</li>
                    <li>Timesheet</li>
                    <li>Meeting Agenda</li>
                    <li>Business Memo</li>
                </ul>
            </div>
            
            <div class="help-card">
                <h4>📝 Professional Docs (2)</h4>
                <ul>
                    <li>Cover Letter</li>
                    <li>Service Contract</li>
                </ul>
            </div>
        </div>
        
        <h2>💡 Template Tips</h2>
        <ul>
            <li><strong>Customize freely</strong> - Templates are starting points, adapt them to your needs</li>
            <li><strong>Save favorites</strong> - Export customized templates as .md files for reuse</li>
            <li><strong>Learn from structure</strong> - Study templates to improve your Markdown skills</li>
            <li><strong>Mix and match</strong> - Combine sections from different templates</li>
        </ul>
        
        <h2>⏱️ Time Saved</h2>
        <p>Each template saves you <strong>30-180 minutes</strong> of formatting and structuring time!</p>
    `,
    
    export: `
        <h1>💾 Export Your Work</h1>
        
        <h2>Three Export Options</h2>
        
        <h3>1. Download as Markdown (.md)</h3>
        <p><strong>What it is:</strong> Plain text file with Markdown formatting</p>
        <p><strong>Best for:</strong></p>
        <ul>
            <li>GitHub repositories and documentation</li>
            <li>Editing later in any text editor</li>
            <li>Version control (Git)</li>
            <li>Sharing with developers</li>
        </ul>
        <p><strong>How:</strong> Click "Download .md" button or press <code>Ctrl/Cmd + S</code></p>
        
        <hr>
        
        <h3>2. Download as HTML (.html)</h3>
        <p><strong>What it is:</strong> Complete webpage you can open in any browser</p>
        <p><strong>Best for:</strong></p>
        <ul>
            <li>Sharing formatted documents with non-technical people</li>
            <li>Printing documents</li>
            <li>Creating standalone documentation</li>
            <li>Archiving formatted content</li>
        </ul>
        <p><strong>How:</strong> Click "Export HTML" in the export menu</p>
        
        <hr>
        
        <h3>3. Copy HTML to Clipboard</h3>
        <p><strong>What it is:</strong> Copies HTML code to your clipboard</p>
        <p><strong>Best for:</strong></p>
        <ul>
            <li>Pasting into email newsletters</li>
            <li>Blog posts and CMS systems</li>
            <li>Quick sharing via any medium</li>
            <li>Embedding in websites</li>
        </ul>
        <p><strong>How:</strong> Click the copy icon in the export menu</p>
        
        <hr>
        
        <h2>📁 Where Do Files Go?</h2>
        <p>Downloaded files go to your browser's default <strong>Downloads folder</strong>.</p>
        
        <h2>💡 Export Tips</h2>
        <ul>
            <li><strong>Markdown for editing:</strong> Use .md if you'll modify the content later</li>
            <li><strong>HTML for sharing:</strong> Use .html for finished documents</li>
            <li><strong>Copy for quick paste:</strong> Use copy HTML for immediate use</li>
            <li><strong>Print from HTML:</strong> Export HTML, open in browser, press Ctrl+P</li>
        </ul>
        
        <h2>🔒 Is My Data Safe?</h2>
        <p><strong>Yes!</strong> Everything stays in your browser. Your documents are:</p>
        <ul>
            <li>✅ Stored locally on your computer</li>
            <li>✅ Never uploaded to any server</li>
            <li>✅ Completely private and secure</li>
            <li>✅ Available even offline</li>
        </ul>
        
        <h2>🎓 Quick Reference</h2>
        <table>
            <tr><th>Format</th><th>Use When</th></tr>
            <tr><td>Markdown (.md)</td><td>You'll edit it later or use in GitHub</td></tr>
            <tr><td>HTML (.html)</td><td>Sharing final, formatted version</td></tr>
            <tr><td>Copy HTML</td><td>Pasting into emails or websites</td></tr>
        </table>
    `
};
