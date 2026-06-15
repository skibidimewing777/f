# Personal Portfolio

A modern, responsive, single-page personal portfolio built with plain **HTML, CSS, and
vanilla JavaScript** — no build step, no dependencies. Drop it on any static host and go.

## ✨ Features

- **Responsive** layout that looks great on mobile, tablet, and desktop
- **Dark / light theme** toggle that remembers your choice and respects system preference
- **Smooth scroll reveal** animations and animated stat counters
- **Sticky navigation** with active-section highlighting and a mobile menu
- **Animated gradient background** with floating orbs
- **Accessible**: keyboard focus styles, ARIA labels, and `prefers-reduced-motion` support
- **Sections**: Hero, About, Skills, Projects, Experience, Contact (with a working
  `mailto:` fallback form)
- Zero dependencies — just three small files

## 📁 Structure

```
.
├── index.html      # Page markup and content
├── css/
│   └── styles.css  # Theme tokens, layout, components, responsive rules
└── js/
    └── main.js     # Theme toggle, nav, scroll reveal, counters, form
```

## 🚀 Run locally

It's a static site, so just open `index.html` in a browser. For a local server (recommended
so relative paths and the contact form behave consistently):

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

Or with Node:

```bash
npx serve .
```

## 🎨 Make it yours

All content lives in `index.html`. Search and replace the placeholders:

| Placeholder | Replace with |
|---|---|
| `Your Name` | Your full name |
| `YN` | Your initials (brand mark + avatar) |
| `you@example.com` | Your email address |
| `Your City` | Your location |
| GitHub / LinkedIn / X links | Your social profile URLs |
| Project / Experience blocks | Your real projects and roles |

To tweak the look, edit the CSS custom properties at the top of `css/styles.css`
(under `:root` and `[data-theme="dark"]`) — colors, gradients, radius, and spacing
are all controlled there.

### Wiring up the contact form

The form currently opens the visitor's email client via `mailto:` (no backend needed).
To collect submissions instead, point the `<form>` at a service like
[Formspree](https://formspree.io/) or [Getform](https://getform.io/), or replace the
`fetch`/submit logic in `js/main.js` with your own endpoint.

## 🌐 Deploy

This works on any static host:

- **GitHub Pages** — push to a repo and enable Pages on the branch root
- **Netlify / Vercel / Cloudflare Pages** — point at the repo; no build command needed
- **Any web server** — upload the files as-is

## 📄 License

Free to use and adapt for your own portfolio.
