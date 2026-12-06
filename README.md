# Portfolio

My personal site: one page, no framework, no build step, served by GitHub Pages.

**Live:** https://ahmedsobhy28.github.io/portfolio-redesign/

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page: hero, about, projects, stack, credentials, contact |
| `style.css` | All styling, including the responsive rules and the reduced-motion overrides |
| `main.js` | Page behaviour: headline animation, scroll reveals, stat counters, mobile menu, pointer effects |
| `fonts/` | Space Grotesk and JetBrains Mono, latin subset, self-hosted |
| `thumbs/` | Project screenshots and the portrait |
| `.github/workflows/security.yml` | Secret scan and SAST on every push and pull request |

## Running it locally

There is nothing to install. Opening `index.html` directly works, but the
fonts load more reliably over HTTP:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Notes on the build

- **No JavaScript is required.** The page renders and every link works with
  scripts off. `main.js` only adds motion and the mobile menu; the stylesheet
  keeps the menu visible when scripting is unavailable.
- **Fonts are local.** Two woff2 files in `fonts/` instead of a request to
  Google Fonts, so the page has no third-party dependencies and the CSP can
  stay at `default-src 'self'`.
- **Content security policy** is set in a `<meta>` tag in `index.html`. If you
  add a script, a style or an image from another domain, add it to that policy
  or the browser will block it.
- **Project cards** are plain HTML: one `<article>` per project with a
  screenshot, a short "what it does" and "status" description, the stack and
  two links. Copy a card to add a project.

## Editing the content

Everything lives in `index.html`. The parts worth knowing:

- The hero stats (`8`, `2`, `4`) are in `.stats`, and each number also has a
  `data-count` attribute that the counter animation reads.
- The progress bar on the study planner card uses the `.fill-65` class; change
  the number in that class and in `style.css` if the figure moves.
- The CV, contact form and backlog links point at my older Vercel site, which
  still hosts those files.
