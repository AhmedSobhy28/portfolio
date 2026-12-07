# Portfolio site

Ahmed Sobhy's personal portfolio: one page, no framework, no build step, served
by GitHub Pages. Eight project cards with live demos and source, plus a CV link
and contact details.

**Live:** https://ahmedsobhy28.github.io/portfolio/

![The portfolio home page](thumbs/og.jpg)

## What is on the page

A hero, a "what I can be hired for" strip, an about section, eight project cards,
the stack I work in, credentials, a short FAQ and contact. Each card carries a
screenshot in a browser frame, a short description of what the project does and
its current status, the stack, and links to the live demo and the code. Four
cards show at first; the chips above them filter the set by kind and "View all"
opens the rest. With scripting off, every card stays on the page.

The CV, the contact form and the backlog page are still served by my older site,
ahmedsobhy.vercel.app, whose source is in
[AhmedSobhy28/portfolio-v1](https://github.com/AhmedSobhy28/portfolio-v1).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page: hero, about, projects, stack, credentials, contact |
| `style.css` | All styling, including the responsive rules and the reduced-motion overrides |
| `main.js` | Page behaviour: headline animation, scroll reveals, stat counters, mobile menu, project filters, nav state, pointer effects |
| `fonts/` | Space Grotesk and JetBrains Mono, latin subset, self-hosted |
| `thumbs/` | Project screenshots, the portrait and the social preview image |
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
