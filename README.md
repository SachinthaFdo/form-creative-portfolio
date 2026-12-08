# FORM — Creative Portfolio

An independent creative and technology studio website based in Sri Lanka, built as a cinematic, interactive digital portfolio.

**Live website:** [form-studio-motion.vercel.app](https://form-studio-motion.vercel.app/)

## Overview

FORM brings digital experiences, software engineering, motion and visual design, and AI & automation together in a single visual system. The site combines oversized editorial typography with original procedural WebGL artwork, native scrolling, and responsive layouts.

## Features

- Full-viewport animated hero and four distinct WebGL discipline scenes.
- Native sticky-panel stacking with scroll-linked scale and depth transitions.
- Blue digital experiences, antique-gold engineering, coral motion and violet intelligence palettes.
- Pointer-responsive, softly blended ivory footer wordmark.
- Studio, approach, individual service, contact, privacy and terms pages.
- Structured navigation, canonical metadata, sitemap, robots.txt and a custom 404 page.
- Reduced-motion support and visual fallbacks for WebGL rendering.
- Multi-step project inquiry interface; the brief is prepared locally for download, not submitted to a server.

## Technology

HTML5, CSS3, vanilla JavaScript, WebGL (GLSL fragment shaders), Google Fonts and Vercel static hosting. No framework or package installation is required.

## Run locally

Requires Python 3 (or another static HTTP server).

```sh
git clone https://github.com/SachinthaFdo/form-creative-portfolio.git
cd form-creative-portfolio
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). On Windows, use `py -m http.server 8000` if needed. Serve from the repository root rather than opening the HTML file directly, because navigation uses root-relative paths.

## Project structure

```text
.
├── index.html                 # Homepage
├── style.css                  # Design system, responsive layouts and motion
├── app.js                     # WebGL scenes and interactions
├── favicon.svg
├── expertise/
│   ├── index.html
│   ├── digital-experiences/
│   ├── software-engineering/
│   ├── motion-design/
│   └── ai-automation/
├── approach/
├── about/
├── contact/
├── privacy/
├── terms/
├── 404.html
├── robots.txt
└── sitemap.xml
```

## Motion architecture

The fragment shader defines procedural scene variants. A requestAnimationFrame loop renders visible canvases, with a bounded pixel budget for discipline panels. The discipline stage uses native sticky positioning, and scroll progress controls the outgoing panel's scale and dimming. The footer uses a single text surface with a smoothly interpolated radial highlight rather than duplicated glyph layers.

## Deployment

Import this repository into Vercel as a static project (Framework Preset: Other; root directory: repository root; no build command). The existing live website was deployed directly to Vercel; importing or linking this repository is a separate configuration step. Update canonical URLs and the sitemap if the public domain changes.

## Verification and limitations

The exported JavaScript passes a syntax check. The latest rendering controller was also checked with a mocked DOM/WebGL draw loop. Full browser compatibility, visual performance and end-to-end inquiry testing have not been completed. No server-side contact submission, authentication or CMS is included.

## License

No open-source license is currently specified. Public visibility does not grant permission to reuse the design or code.
