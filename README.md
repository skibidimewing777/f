# Personal Portfolio

A modern, responsive personal portfolio / presentation page built with pure HTML, CSS, and JavaScript — no frameworks or build tools required.

## Structure

```
index.html   — markup & content
style.css    — all styles (dark theme, animations, responsive)
script.js    — typewriter effect, scroll reveal, nav behaviour, contact form
```

## Sections

| # | Section  | Description                                     |
|---|----------|-------------------------------------------------|
| 1 | Hero     | Name, animated role typewriter, CTA buttons     |
| 2 | About    | Bio, personal details, stats cards              |
| 3 | Skills   | Grouped skill tags (Frontend / Backend / Tools) |
| 4 | Projects | Project cards with links and tech stack         |
| 5 | Contact  | Social links + contact form                     |

## Customisation Checklist

Edit `index.html` to replace the placeholder content:

- `Your Name` → your real name
- `YN` (nav logo) → your initials
- Hero tagline and bio text
- `your@example.com`, LinkedIn URL, GitHub URL
- Project cards (title, description, tech tags, links)
- About stats numbers and detail items (location, email, status)

Edit `script.js` to update the `roles` array with your actual titles.

To hook up the contact form, replace the `setTimeout` simulation in `script.js` with a real endpoint (e.g. [Formspree](https://formspree.io), [EmailJS](https://emailjs.com), or your own API).

## Running locally

Open `index.html` in any browser — no server needed.

For live-reload during development:
```bash
npx serve .
# or
python3 -m http.server 8000
```
