# Site analysis and implementation plan

## Reference review

Reviewed the live home page and navigation at `udyogmitraindia.com`, plus the publicly readable MSME Clinic and Resources pages. A few linked pages returned a bot verification page, so their detailed layouts and interactions could not be confirmed. The page structure below distinguishes observed items from links present in the navigation.

### Reference sitemap and navigation

- **Home**
- **About Udyog Mitra**: About Us, Startups & Entrepreneurship, Udyog Mitra Initiatives, Gallery, Blogs
- **MSME Clinic**: MSME Clinic, Meet Our Experts, Book Your Appointment
- **Subscriptions**
- **Resources**: Resources, Atmanirbhar Patrika (E-Bulletin), Government Schemes, Video Library
- **Contact**
- Footer: office address, email, phone, social profiles, Privacy Policy and Terms & Conditions
- The captured home page exposed a hamburger menu in its mobile layout. The exact desktop dropdown behavior was not independently confirmed.

### Observed page order and layout

- **Home**: hero with primary and secondary calls to action; “Who We Are” introduction and leadership statement; three offering cards; subscriber feedback slider; subscription callout; office and contact footer.
- **MSME Clinic**: page introduction and join action; three service cards; FAQ list; final join action; footer.
- **Resources**: introduction; resource links/cards for bulletin, guides, webinars, government notifications and templates; vendor-development/business-opportunity section; CTA; footer.
- **Contact, appointment booking and other linked pages**: present in navigation, but some were blocked by bot verification during this review, so their layouts and form behavior could not be confirmed.

### Visual language and interactions observed

- Navy and gold/yellow are the dominant brand colors, with white and warm pale neutral surfaces. The supplied new logo was used as the source for this site’s navy/gold palette.
- The reference uses a clean sans-serif style, generous whitespace, centered content blocks, rounded cards and simple line-style icons.
- The home page exposes a feedback carousel with Previous/Next controls and slide selectors. A hero/CTA slider is also indicated by repeated hero material in the public page content, but its precise timing and transition were not confirmed.
- Scroll-reveal effects, loading treatment, sticky-header behavior, hover animation and form submission details could not be reliably confirmed from the available read-only page views. This implementation uses restrained reveal and hover motion, a sticky header, an accessible responsive menu and local form feedback.

## New site structure

- Home
- About the Foundation: vision, mission, Nashik base and six-stage enterprise journey
- Initiatives: seven-step integrated development model
- Focus areas: School of Entrepreneurship; Startup Scale-Up & Growth Centre; MSME Clinic; MSME Growth Mentorship; Innovation Club
- Partnerships & CSR: institutional partnerships, YCMOU collaboration and CSR partnership areas
- Implementation & impact: proposed implementation steps and proposed / potential indicators
- Resources: placeholder sections for bulletin, government schemes, video library, blogs, experts and gallery
- Contact and appointment booking
- Subscription details placeholder

The supplied corporate profile is the only source used for programme copy and facts. The older site’s testimonials, event imagery, resource entries, subscription offer, team profiles and policy text are not carried over as factual content.

## Implementation plan

1. Create a responsive React/Vite frontend with reusable page, focus-area and form components.
2. Implement the new navigation and pages around the presentation’s five focus areas, two programme models and partnership/impact content.
3. Add a Spring Boot API, H2 local database with MySQL configuration, validated enquiry and appointment endpoints, optional SMTP notifications, an admin-key-protected list and a honeypot field.
4. Document local setup, environment variables, content assumptions and sections that need Foundation-approved material.

The website is built in `/frontend` and `/backend` under this project folder. This document records the analysis and intended structure; detailed browser comparison at tablet and desktop sizes remains a follow-up because the reference pages and the local site were not exhaustively inspected at every viewport.
