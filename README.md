# realitytechnicians.com

A simple landing page for modern times.

Animated GIF creator unknown, captured from the animated film _Fantastic Planet_, 1973.

## Building locally

The site is [MkDocs](https://www.mkdocs.org) with the
[Material](https://squidfunk.github.io/mkdocs-material/) theme.

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve          # live preview at http://127.0.0.1:8000
.venv/bin/mkdocs build --strict # production build into site/
```

## Deploying

Pushes to `main` build and deploy the site to GitHub Pages via
`.github/workflows/deploy.yml`. The Pages source must be set to **GitHub Actions**
(Repository → Settings → Pages → *Build and deployment* → Source).

The custom domain is `realitytechnicians.com` (apex); `www.realitytechnicians.com`
redirects to it automatically. The `docs/CNAME` file records the domain.