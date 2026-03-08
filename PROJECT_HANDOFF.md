# Sweta Hospital Website Handoff

## Project Context
- Project: Sweta Hospital website
- Type: static one-page informational hospital website
- Stack: plain HTML, CSS, and minimal JavaScript
- Goal: create a review-ready website that works on desktop and mobile and is easy to share with client
- Primary conversion goals:
  - phone calls
  - directions / location access
- No backend features:
  - no appointment booking
  - no form handling
  - no login
  - no chatbot

## Design Direction Finalized So Far
- Tone:
  - warm
  - trustworthy
  - community-focused
  - simple English for Indian audience
  - not startup-like
  - not overly premium/corporate
- Color direction based on provided tokens:
  - Primary: #519CAB
  - Primary hover: #417F8C
  - Accent CTA: #FFC64F
  - Accent CTA hover: #F8AC0B
  - Tint: #C3E7F1
  - Text primary: #20373B
  - Text muted: #3F5A5E
  - Border: #E2E8F0
  - White: #FFFFFF
- Footer contrast direction finalized:
  - background: #20373B
  - text: white / tint hierarchy

## Typography System Finalized
- H1: 40px
- H2: 32px
- H3: 24px
- H4: 18px
- Body large: 16px
- Body regular: 14px
- Body small: 12px
- Caption: 12px
- Font family: Inter

## Section Decisions Finalized
### Header / Nav
- Sticky navbar
- Desktop:
  - brand left
  - About, Doctors, Services, Contact, Call Now on right
- Mobile:
  - brand left
  - circular call icon right

### Hero
- Current headline:
  - Trusted Multi-Specialty Hospital for Your Family
- Hero includes:
  - subtext
  - Call Now CTA
  - Get Directions CTA
  - emergency microcopy
  - doctor cutout image on right
  - two pills:
    - Modern facilities
    - Community-trusted care
- Hero visual direction is based on Option E from hero comparison
- Generic hero padding bug from `.section` spacing was fixed with a hero-specific breakpoint override

### About / Trust
- About section remains trust- and positioning-focused
- Core facilities card was removed
- Trust stats remain

### Doctors
- Desktop:
  - horizontal manually scrollable row inspired by reference
  - doctor cards use portrait-first layout with text below image
- Mobile:
  - single-row auto-scrolling marquee using same visual style as desktop
  - cards pause on interaction
  - reduced-motion handling is present

### Specialties
- Desktop:
  - controlled bento layout retained
  - top two featured cards are larger
- Mobile:
  - icon on left, text on right
  - descriptions hidden on mobile
- Real specialty icons now used from `Assest/`

### Achievements / News
- Static image-led grid retained

### Testimonials / Patient Voices
- Reverted to simple card layout after trying more editorial directions
- Alternating order:
  - video
  - text
  - video
  - text
- Uniform card sizing was normalized

## Major Changes Made During This Iteration
- Moved from single embedded HTML approach toward cleaner split files
- Built and refined:
  - `index.html`
  - `styles.css`
  - `script.js`
- Added comparison/reference exploration files:
  - `hero-layout-options.html`
  - `patient-voices-layout-options.html`
  - `specialties-layout-options.html`
  - `specialty-icon-layout-options.html`
- Added Git setup locally
- Created initial commit and connected GitHub remote

## Assets Currently Used
Inside `Assest/`:
- `Hero Banner Image.png`
- `Hero Image.jpg`
- `Obstetrics & Gynecology.png`
- `Pediatrics.png`
- `diagnostic.png`
- `drug.png`
- `orthopedics.png`
- `surgery.png`

## Current Hero Image Notes
- The hero now uses `Hero Banner Image.png`
- The image is treated as a transparent cutout / figure, not a framed photo
- Recent requests applied:
  - move image further right
  - align image to bottom edge
  - remove decorative circle shapes behind image
  - avoid pill overlap as much as possible
  - center image in mobile view
  - reduce mobile top padding
- This area may still need final visual tuning after next review

## Git / Repo Status
- Local repo initialized
- Remote connected to:
  - https://github.com/Abhishek-Tigga/sweta-hospital-website
- First commit already created and pushed

## Things Learned / Constraints
- User wants simple English suitable for Indian audience
- User prefers to review multiple visual directions in separate HTML files before applying big changes
- Static hosting is enough for this project
- The site depends on local relative asset paths, so copying must preserve folder structure
- Vercel import flow was confusing; Netlify may be easier for static review builds

## Things Still To Do
### Content
- Replace placeholder phone number if still placeholder
- Replace placeholder address if still placeholder
- Replace placeholder doctor names/details if needed
- Replace placeholder testimonials/news copy if client wants realistic content

### Visual Refinement
- Final polish for hero image placement
- Re-check pill placement in hero after any image changes
- Finalize specialty icon style for desktop and mobile after client feedback
- Re-check desktop doctor row spacing and scroll behavior visually
- Final responsive QA across common screen sizes

### Deployment / Review
- Share deployed review link with client
- Gather feedback in buckets:
  - content
  - design
  - missing details
- Apply review round as v2 instead of piecemeal hotfixes

## Key Files For Restart / Copy
### Required for site to run correctly
- `index.html`
- `styles.css`
- `script.js`
- `Assest/` folder

### Recommended to copy too
- `.gitignore`
- `PROJECT_HANDOFF.md`

### Optional reference files
- `hero-layout-options.html`
- `patient-voices-layout-options.html`
- `specialties-layout-options.html`
- `specialty-icon-layout-options.html`

## If Starting Fresh In Another Directory
1. Create a new folder
2. Copy these into it:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `Assest/`
3. Open `index.html` in browser
4. If using Git, also copy `.gitignore`
5. If you want design history and decision context, also copy `PROJECT_HANDOFF.md`

## Quick Sanity Check After Copying
- open `index.html`
- verify hero image loads
- verify specialty icons load
- verify doctor row animation works on mobile width
- verify CSS is applied
- verify no broken relative paths
