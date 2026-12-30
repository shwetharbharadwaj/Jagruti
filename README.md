# JAGFORM Health and JAGRUTI

A React + Vite application with two separately routed websites:

- JAGFORM Health corporate website at `/`
- JAGRUTI clinical microsite at `/Jagruti`

## JAGFORM routes
- `/` — Home
- `/about` — About Us
- `/philosophy` — Our Philosophy
- `/approach` — Our Approach
- `/initiatives` — Initiatives
- `/leadership` — Leadership
- `/knowledge` — Knowledge Centre
- `/contact` — Contact

## JAGRUTI routes
- `/Jagruti` — Home
- `/Jagruti/about` — About JAGRUTI
- `/Jagruti/doctor` — Meet Your Doctor
- `/Jagruti/services` — Our Clinical Services
- `/Jagruti/approach` — TRANSFORM™ Approach
- `/Jagruti/patient-journey` — Patient Journey
- `/Jagruti/knowledge-centre` — Knowledge Centre
- `/Jagruti/faqs` — Frequently Asked Questions
- `/Jagruti/appointments` — Appointments & Contact

## Local development
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` for JAGFORM Health and `http://localhost:5173/Jagruti` for the JAGRUTI microsite.

Build with `npm run build`.

## Engineering conventions
- One route-level page component per website tab.
- Shared components for headers, footers, page introductions and content cards.
- JAGRUTI has its own layout and stylesheet, separate from corporate styling.
- React Router handles client-side navigation.
- Responsive layout and semantic HTML.

## Scope notes
The JAGRUTI content is based on the supplied `website content.docx`. Contact details remain as source placeholders because confirmed clinic details were not supplied. The appointment form is currently a front-end layout only; no appointment submission backend or notification integration is configured.
