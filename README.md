# Udyog Mitra Foundation website

Responsive React website based on the Udyog Mitra Foundation 2026–27 corporate profile, with a Spring Boot API for contact enquiries and appointment requests.

## Project structure

```text
frontend/  React, Vite, React Router and Framer Motion
backend/   Spring Boot REST API, Spring Data JPA, H2/MySQL
```

## Run locally

### Backend

Requires Java 21 and Maven.

```sh
cd backend
mvn spring-boot:run
```

The default local database is a file-backed H2 database at `backend/data/udyogmitra`. Set `ADMIN_API_KEY` to a private value before using the admin list endpoints. To send email notifications, configure the SMTP environment variables and set `MAIL_ENABLED=true`. Enquiries and appointment requests are still saved when email is disabled.

To use the shared example environment file with zsh, copy it into `backend/.env`, edit the values, then run `set -a; source .env; set +a` from the `backend` directory before starting Maven. Keep `.env` private and out of version control.

For MySQL, set `SPRING_DATASOURCE_URL` to a MySQL JDBC URL and provide `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD`.

### Frontend

Requires Node.js 20.19+ or 22.12+ for Vite 8.

```sh
cd frontend
npm install
npm run dev
```

The frontend expects the API at `http://localhost:8080` by default. Set `VITE_API_URL` if the API uses a different address. Copy `frontend/.env.example` to `frontend/.env.local` when setting this value locally.

## API

- `POST /api/contact` — save a validated contact enquiry.
- `POST /api/appointments` — save a validated appointment request with preferred date and time.
- `GET /api/admin/inquiries` — list enquiries; requires `X-Admin-Key`.
- `GET /api/admin/appointments` — list appointment requests; requires `X-Admin-Key`.

Both public form endpoints accept a hidden `website` honeypot field. A non-empty value is treated as spam and is not stored. Mail notifications go to `MAIL_TO` (defaults to `udyogmitra.coe@gmail.com`) when SMTP is enabled and configured.

## Environment variables

See [`.env.example`](.env.example). Spring Boot does not load `.env` files by default; export its values in the shell or configure them in the deployment environment. Vite reads `VITE_*` variables from `frontend/.env.local`.

## Content notes

- The provided seal image is cropped to the circular mark and optimized as WebP for the header, footer, favicon and social preview.
- The presentation’s proposed indicators are labelled **proposed / potential** and are not shown as achieved figures.
- Resource, gallery, blog, expert, subscription and government-scheme content that was not included in the deck is represented by clean placeholders.
- No testimonial, outcome count, address detail beyond the profile, or programme claim has been invented.
- Email delivery needs SMTP credentials from the Foundation. The admin list needs a private `ADMIN_API_KEY` set in the deployment environment. A production deployment should also configure TLS/HTTPS, database backups and operational access controls.

## Analysis and handoff

See [SITE_ANALYSIS.md](SITE_ANALYSIS.md) for the observed reference sitemap, page layout notes, limits of the live-site review and implementation plan. See [ASSUMPTIONS.md](ASSUMPTIONS.md) for content requiring Foundation review, and [CHANGELOG.md](CHANGELOG.md) for the delivered scope.
