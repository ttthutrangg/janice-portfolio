# Janice Trinh Portfolio (static site)

Plain HTML/CSS/JS, no build step. Published via GitHub Pages.

## Structure

```
index.html              About Me (homepage)           Phase 3, built
work.html               Work Experience                Phase 4
work/<brand>.html       Brand and project pages        Phase 4 to 5
video.html              Video Portfolio                Phase 5
contact.html            Contact                        Phase 4
assets/css/main.css     Shared styles for every page
assets/js/main.js       Mobile menu, footer year
assets/img/             Portrait, favicon, page images (assets/img/<brand>/ per brand)
assets/tools/           Tool logos in brand colours (128px PNG, rounded or background removed)
assets/img/scope/       Visuals for the Scope of Work details
assets/files/           janice-trinh-resume.pdf (add the final version)
```

## Adding a Vietnamese version later

The site is English only for now, with no language button. When the VN version is ready:

1. Mirror the pages under `/vi/` with the same file names (`/vi/index.html`, `/vi/work/atehea.html` ...), set `<html lang="vi">`, and point asset paths to `../assets/`.
2. Add `<link rel="alternate" hreflang="en" href="/">` and `<link rel="alternate" hreflang="vi" href="/vi/">` to each page head.
3. Add the EN | VN switch to the header nav.

Fonts (Be Vietnam Pro, Playfair Display) already cover Vietnamese. The draft VN copy is in the "Website Copy (VN)" doc.
