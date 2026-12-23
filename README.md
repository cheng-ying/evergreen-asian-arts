# Evergreen Asian Arts Association

Bilingual public information for the Seattle arts nonprofit and its flagship program, SeattleTKX (虾图脱口秀).

## Hosting

Serve the repository root from the main branch with GitHub Pages. In Settings → Pages, select **Deploy from a branch**, **main** and **/(root)**. No build or secrets are needed. All assets use relative paths so a project subdirectory works. This repository does not set a custom domain.

## Content

- Edit English copy and its paired Chinese `data-zh` translation in `index.html`.
- Keep the volunteer, workplace giving and contact anchors stable for inbound links.
- Update the event listings link and add past event entries with ISO dates and both languages in `index.html`.
- Check the contact address in the visible text, mail links and structured data together. Email delivery is configured separately from Pages.
- Preview locally with `python3 -m http.server 8000` and open http://localhost:8000/ or http://localhost:8000/?lang=zh.

The performance photographs retain their original credits. No general license to redistribute the photographs is provided.
