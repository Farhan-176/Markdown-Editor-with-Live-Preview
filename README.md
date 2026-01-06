# Markdown Editor with Live Preview

A browser-based Markdown workspace with real-time HTML preview, autosave, keyboard shortcuts, and export options. Built with vanilla HTML/CSS/JS plus Marked, DOMPurify, and Highlight.js (via CDN).

*Project #7 from the 200 Projects Vibe Coding Challenge*

## Features
- Live Markdown-to-HTML preview with syntax highlighting and XSS-safe rendering (DOMPurify)
- Autosave to localStorage with status indicator and word/char/line counters
- Dark/light theme toggle, responsive layout, and resizable split panes
- Export: download `.md`, export full HTML file, or copy sanitized HTML to clipboard
- Template library with categorized snippets, plus emoji test page and help modal with quickstart/cheatsheets
- Mobile-friendly actions sheet and floating download button
- Keyboard shortcuts for save, download, export, and clear

## Quick Start
1) Clone the repo: `git clone https://github.com/Farhan-176/Markdown-Editor-with-Live-Preview.git`
2) Open `index.html` directly in your browser **or** serve locally (recommended for clipboard access):
   - `npx serve .` 
   - or `python -m http.server 8000`
3) Start typing in the left pane; the right pane updates live. Content is autosaved locally.

## Usage Notes
- **Keyboard shortcuts:**
  - Ctrl/Cmd + S → Save to localStorage
  - Ctrl/Cmd + D → Download `.md`
  - Ctrl/Cmd + E → Export HTML
  - Ctrl/Cmd + K → Clear editor
- **Templates:** Use **Templates** in the header (or Quick Actions on mobile) to insert structured docs.
- **Resize panes:** Drag the center divider; layout adapts for mobile/desktop.
- **Help:** Click the Help icon for quickstart and formatting guides.

## Export & Security
- Markdown is parsed by Marked, then sanitized by DOMPurify before rendering/export/copy to mitigate XSS.
- Exported HTML includes minimal styling for readability.

## Project Structure
- `index.html` – main app shell
- `main.js` – core logic (rendering, autosave, templates, shortcuts, help modal)
- `style.css` – layout, themes, responsiveness
- `help-grid.css` – help modal styling
- `templates.js` – template definitions
- `help-content.js` – help/guide HTML snippets
- `additional-templates.js`, `emoji-test.html`, `start.html` – extra assets/demo pages

## Tech Stack
- Vanilla HTML, CSS, JavaScript
- Marked (Markdown parsing), DOMPurify (sanitization), Highlight.js (code highlighting)

## Contributing
Issues and PRs are welcome. Feel free to add new templates, improve styling, or extend export options.
