# IMAGEFACTOR_Y — Editorial Photography Portfolio & Booking Studio

Official portfolio and booking website for photographer **Sanchay Verma** (`imagefactor_y`).

## Features

- **Editorial Portfolio Showcase**: Full-screen photographic hero slideshow, asymmetrical category index, rotating plate-in-focus viewer, and dedicated exhibition pages for all 6 disciplines:
  - `/portfolio/wedding`
  - `/portfolio/portrait`
  - `/portfolio/nature`
  - `/portfolio/product`
  - `/portfolio/street`
  - `/portfolio/political`
- **Interactive Exhibition Lightbox**: Full-screen image inspection with keyboard navigation (`←`, `→`, `Esc`), touch swipe support, image captions, and quick shoot booking.
- **Automatic Folder-Based Image Discovery**: Drop `.jpg`, `.jpeg`, `.png`, or `.webp` files into `/public/images/<category>/` and Vite automatically exposes them to the matching gallery.
- **Booking & Enquiry System (`/book`)**: Client + server-side validated booking enquiry form backed by Node 24's built-in SQLite (`server/data/enquiries.db`), followed by direct **WhatsApp** pre-filled booking links (`https://wa.me/917070948397?text=...`) and **Direct Call** (`tel:+917070948397`).
- **About & Contact Pages**: `/about` and `/contact` featuring Sanchay Verma's photography philosophy, genres, studio contact links, and contact enquiry form.

## Adding or Replacing Photographs

1. Place original `.jpg`, `.jpeg`, `.png`, or `.webp` files into:
   - `public/images/wedding/`
   - `public/images/portrait/`
   - `public/images/nature/`
   - `public/images/product/`
   - `public/images/street/`
   - `public/images/political/`
2. Optional: Update titles, captions, or hero selections in `src/data/portfolio.ts`.
3. Optional: Toggle `"Available for Bookings"` or update studio contact info in `src/config/studio.ts`.

## Running Locally

```bash
# Development (Frontend on :5173 + Express/SQLite API on :5000)
npm run dev

# Production Build & Server (serves dist/ + /api on :5000)
npm run build
npm start
```
