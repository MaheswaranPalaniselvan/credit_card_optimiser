# UI Contract: Credit Card Portfolio Manager

This document defines the interface and event contracts between the HTML view, styling classes, and the JavaScript logic controller.

## DOM Element Bindings

The application logic binds to the following critical DOM elements by their unique IDs (required for compliance with testing guidelines):

| Element ID | HTML Tag | Description | Events |
| :--- | :--- | :--- | :--- |
| `card-form` | `<form>` | Form used to add new credit cards | `submit` |
| `card-name` | `<input>` | Text input for card name | `input` (for validation) |
| `card-limit` | `<input>` | Number input for credit limit | `input` (for validation) |
| `card-network` | `<select>` | Select dropdown for card network | `change` |
| `card-theme` | `<select>` | Color/gradient selection dropdown | `change` |
| `portfolio-list` | `<div>` | Container for rendering list of cards | None |
| `total-limit-display` | `<span>`| Displays the calculated total credit limit | None |

## Styling Variables (CSS Variables)

To maintain aesthetic consistency, the styling system exposes these customizable CSS variables on the `:root` element:

```css
:root {
  --font-primary: 'Outfit', sans-serif;
  --bg-primary: #121214;
  --bg-card: rgba(255, 255, 255, 0.05);
  --text-primary: #ffffff;
  --text-secondary: #a0a0b2;
  
  /* Theme Gradients */
  --grad-sapphire: linear-gradient(135deg, #1b365d 0%, #111e38 100%);
  --grad-gold: linear-gradient(135deg, #d4af37 0%, #856404 100%);
  --grad-emerald: linear-gradient(135deg, #0f5132 0%, #082d1c 100%);
  --grad-ruby: linear-gradient(135deg, #842029 0%, #4c1116 100%);
  --grad-charcoal: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
}
```

## Dynamic Elements & Markup Schema

Cards added dynamically into `#portfolio-list` must follow this structure:

```html
<div class="cc-visual-card card-[theme-name]" data-card-id="[id]">
  <div class="cc-visual-header">
    <span class="cc-visual-network">[network-name]</span>
    <span class="cc-visual-chip"></span>
  </div>
  <div class="cc-visual-body">
    <div class="cc-visual-name">[card-name]</div>
  </div>
  <div class="cc-visual-footer">
    <div class="cc-visual-limit-label">Limit</div>
    <div class="cc-visual-limit">$[formatted-limit]</div>
    <button class="cc-delete-btn" aria-label="Delete card" data-action="delete" data-card-id="[id]">&times;</button>
  </div>
</div>
```
