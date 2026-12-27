# Akshay's Portfolio — Motion Graphic Designer & Illustrator

A calm, editorial portfolio website featuring **6 Animated Motion Videos (+ Hero Showreel)**, **9 Adobe Illustrator Works**, **Services**, an interactive **4-Step Process**, **About & Experience Timeline**, **Tools**, **Testimonials**, **FAQ Accordion**, **Interactive Resume / CV**, and **Working Contact & Social Previews**.

Built with warm alabaster neutrals, muted sage and soft terracotta accents, and Google Fonts (**Fraunces**, **Plus Jakarta Sans**, and **JetBrains Mono**) with a persistent Light / Soft Slate Dark mode toggle.

## Previewing the Website

Open [`index.html`](index.html) in any modern browser — no build step or server required.

## Customizing Content in [`data.js`](data.js)

Everything is organized inside [`data.js`](data.js):

### 1. Motion Videos (`heroShowreel` & `motionVideos`)
- Drop `.mp4` or `.webm` files into `assets/videos/`
- Set `videoSrc: "assets/videos/your-video.mp4"` on the matching item (and optionally `poster: "assets/videos/your-poster.jpg"`).
- While `videoSrc` is `null`, smooth 60fps generative motion reels play automatically in the cards and theater player.

### 2. Illustrator Work (`illustrations`)
- Export `.png`, `.jpg`, or `.svg` files into `assets/illustrations/`
- Update each item's `image`, `title`, `category`, `filterGroup`, `client`, `tools`, `description`, `palette`, and `specs`.

### 3. Profile, Resume, Services & Socials
- Update `owner`, `stats`, `clients`, `services`, `process`, `experience`, `tools`, `testimonials`, `faqs`, `resume`, and `socials` in `data.js`.
- Add your live profile URLs to `socials[].url` (when `null`, clicking opens a handle preview card with a working Copy Handle button).

## Working Interactive Features
- Sticky navigation with scroll-spy active section highlighting & mobile drawer
- Light / dark theme toggle (saved in `localStorage`)
- Category tabs (`All Work`, `Motion Videos`, `Illustrator Work`) + discipline sub-filters
- **Video Theater Modal**: Play/Pause, Restart, Scrubber, Speed (`0.5×–2×`), Loop, Fullscreen, Prev/Next film, Case Study metadata, Keyboard shortcuts, and `Inquire About Similar Film` CTA
- **Illustration Lightbox Modal**: Zoom/Fit, click-to-zoom, Save/Download, Prev/Next artwork, clickable hex color swatches (copy to clipboard), and `Commission Similar Style` CTA
- **Services & Process**: Clicking any service pre-selects that project type and starter message in the Contact form; interactive 4-step workflow tabs
- **Resume / CV Modal**: Print / Save PDF (`window.print()`) and Copy Summary
- **FAQ Accordion** with animated expand/collapse
- **Contact Form**: Validation, live confirmation, pre-filled `Open in Email App (mailto:)` link, and `Copy Brief Draft`
- **Social Profile Modal** & **Setup Guide Modal**
