# Graceview Eye Clinic website

Plain HTML, CSS and JavaScript. There is no build step, framework or package to install. Open `index.html` in a browser, or upload the whole folder to any static host (the live copy runs on Netlify by drag and drop).

## Folders and files

| Path | What it holds |
|---|---|
| `*.html` | One file per page (15 pages, listed below) |
| `style.css` | The one stylesheet for every page. Phone layouts are in the `max-width` media queries |
| `site.js` | The one script for every page: menus, booking window, contact form, carousels and the page content lists |
| `images/` | Photos and logos (`.webp`, `.svg`) |
| `images/icons/` | The small 3D icons in the page headers |
| `images/hmo/` | HMO logos |
| `fonts/` | Lexend (body text) and Marcellus (headings), served from the site itself |

## Pages and how they connect

Every page shares the same header (main menu, Book button, phone menu), footer and floating WhatsApp button.

| Page | File | Reached from |
|---|---|---|
| Home | `index.html` | Logo, menu |
| Our story | `about.html` | Menu: About |
| Our founder | `founder.html` | Menu: About; home page founder section |
| Inside our clinic | `clinic.html` | Menu: About |
| Careers and training | `careers.html` | Menu: About; footer |
| Our services | `services.html` | Menu: Eye care; home page services |
| Conditions we treat | `conditions.html` | Menu: Eye care; Services page |
| Glasses and contact lenses | `optical.html` | Menu: Eye care |
| Child eye care | `children.html` | Menu; home page child eye care section |
| HMOs and payment | `fees.html` | Menu: Patients; home page HMO strip |
| FAQs | `faqs.html` | Menu: Patients; home page |
| Eye health tips | `tips.html` | Menu: Patients; home page tips |
| Patient stories | `stories.html` | Menu: Patients; home page testimonials |
| Locations | `locations.html` | Menu; Contact page |
| Contact | `contact.html` | Menu; footer |

## Where the content lives

Short page text is written in each HTML file. Lists that repeat or are reused are kept as arrays in `site.js`, so they can be edited in one place:

| Content | Array in `site.js` |
|---|---|
| Services and their groups | `SV` |
| Conditions and their groups (Treatment, Ongoing management, Specialist referral) | `CD`, `CG` |
| Eye health tips | `TP` |
| FAQs | `FQ` |
| Patient stories (home page and Patient stories page) | `TM` |
| Accepted HMOs (14) | `HMOS` |
| Clinic rooms and equipment | `RM`, `EQ` |
| Reasons for visit in the booking window | `SERVICES`, `MORE` |
| Relationship options in the booking window | `REL` |

## Business rules

- **Opening hours** (both clinics): Monday to Friday 8am to 6pm; Saturday and public holidays 8am to 2pm; Sunday closed. The "Open now" line uses Lagos time.
- **Phone** 0803 507 9789 (calls, eye emergencies). **WhatsApp** 0815 588 1290. **Email** gracevieweyeclinic@gmail.com.
- **Call and email links** open the phone or email app directly, with no extra screen.
- **Booking window** (opens from every Book button): one or more patients (up to 6), each with Title, First name, Middle name (optional), Last name, relationship, age and reasons for visit. Type of visit is at the clinic, a home visit (asks for an address) or a WhatsApp or video call. The request is sent as a pre-filled WhatsApp message to 0815 588 1290.
- **Date rules**: no past dates; Sundays are refused; same-day requests are refused within 30 minutes of closing.
- **Contact form**: choose a subject ("Book an appointment" opens the booking window), fill in your details, then send by WhatsApp, email, or call. Pages can preselect the subject with `contact.html?topic=hmo` (also `optical`, `enquiry`).
- **No prices** are shown anywhere on the site. Fees are given on enquiry.

## Notes for editing

- Phone-only layout rules sit inside `@media (max-width:760px)` (and 700px or 520px) blocks; desktop rules are outside them. A phone fix should go in a phone block so the desktop layout is untouched.
- Motion is switched off for visitors whose device asks for reduced motion.
