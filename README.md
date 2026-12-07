# Zovii.vip Website

Official website for the **Zovii** brand.

**Domain:** [zovii.vip](https://zovii.vip)

---

## Project Structure

This repo is organized so it stays clean forever. Every file has a clear home.

```
zovii-website/
│
├── index.html                  # Homepage only
│
├── pages/                      # ALL other pages go here
│   ├── about.html
│   ├── contact.html
│   └── ...
│
├── components/                 # Shared pieces (loaded on every page)
│   ├── navbar.html
│   └── footer.html
│
├── assets/
│   ├── css/
│   │   ├── variables.css         # Colors, fonts, spacing
│   │   └── main.css              # Global styles
│   ├── js/
│   │   ├── components.js         # Automatically loads navbar + footer
│   │   └── main.js               # Site-wide JavaScript
│   ├── images/                 # Logos, icons, photos
│   └── fonts/                  # Custom fonts
│
└── .gitignore
```

### Rules (so it never gets messy)

| What you're adding          | Where it goes              |
|----------------------------|----------------------------|
| New page                   | `pages/your-page.html`     |
| Homepage                   | `index.html` (root only)   |
| Navbar or Footer change    | `components/`              |
| CSS                        | `assets/css/`              |
| JavaScript                 | `assets/js/`               |
| Image / Logo               | `assets/images/`           |
| Font                       | `assets/fonts/`            |

---

## How shared Navbar + Footer work

Every page includes this one script:

```html
<script src="/assets/js/components.js"></script>
```

`components.js` automatically loads `components/navbar.html` and `components/footer.html` into the page.  
You only edit the navbar or footer **once** and every page stays consistent.

---

## Adding a new page

1. Create a file in `pages/` (example: `pages/about.html`)
2. Copy the basic structure from `index.html`
3. The navbar and footer will load automatically

That's it.
