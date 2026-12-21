# Clinic Website: Technical Document

Status: Draft v0.3, 20 Dec 2026 (4 doctors; hosting and domain decided)
Scope: public showcase website, patient self-booking, and a dashboard with availability control for each of the clinic's 4 doctors.

---

## 1. Summary

A single Next.js application serves the public showcase site, the patient booking flow and the doctors' dashboards. Supabase provides the Postgres database and authentication. Patients verify themselves with a one-time code before booking, with no passwords. The clinic has **4 doctors**. Each signs in separately and manages their own appointments and availability. Patients choose a doctor (or the first available one) when booking.

**One decision is open and needs the client:** how patients receive their verification code (Section 8).

## 2. Approved stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend + backend | Next.js (App Router, TypeScript) | Server Components, Server Actions, route handlers. No separate backend service. |
| Database | Supabase Postgres | Constraints, transactions, row-level security. |
| Authentication | Supabase Auth | Patients, the 4 doctors and an optional admin, separated by role. |
| Session handling | `@supabase/ssr` in Next.js | Cookie-based sessions with refresh in middleware/proxy. |
| Email | Resend (Option A) | Sent through Supabase custom SMTP and the Resend API. |
| WhatsApp | Meta WhatsApp Cloud API (Option B) | Via Supabase Send SMS hook. |
| Hosting | Firebase App Hosting (Google Cloud) | Managed Next.js hosting on Cloud Run. Needs a Blaze billing account (card on file). Free inside monthly limits. |
| Domain | GoDaddy | Registered in the client's name. |

Hosting and domain are decided (see Section 11).

## 3. Decisions needed

| # | Decision | Options | Owner |
|---|---|---|---|
| D1 | Patient verification channel | A: Email via Resend (Free or $20 Pro). B: WhatsApp via Meta API. | Client |
| D2 | Supabase plan | Free (pauses after 1 week of inactivity, no automatic backups) or Pro ($25/month). | Client |
| D3 | Hosting | Decided: Firebase App Hosting. Needs a card on file, a budget alert and a spend cap. | Decided |
| D4 | Who sees all four doctors' calendars (owner or reception) | An admin role, or each doctor sees only their own. | Client |
| D5 | Domain registrar | Decided: GoDaddy, in the client's name. Confirm the renewal price with the client. | Decided |

## 4. Architecture

```
Browser (patient / doctor / admin)
        |
        v
Next.js app on Firebase App Hosting (Server Components, Server Actions, route handlers)
   |            |                    |
   |            |                    +--> Resend API (confirmation emails)  [Option A]
   |            |                    +--> Meta Cloud API (WhatsApp OTP)     [Option B]
   |            v
   |      Supabase Auth  <-- custom SMTP (Resend) or Send SMS hook (Meta)
   v
Supabase Postgres (RLS, exclusion constraint, RPC functions)
```

- The browser never writes appointments directly. All writes go through Postgres functions called from Server Actions.
- The anonymous public site reads only doctor profiles, treatments and free slots, and never any patient data.

## 5. Functional modules

### 5.1 Public showcase site
- Home, team page (photo, specialty and short bio for each of the 4 doctors), treatments (one page each), before/after gallery, reviews, location and contact, "Book appointment" button.
- Content comes from the `treatments` table and static files, so the client can update treatments without a developer.
- Targets: fast load (static rendering, optimised images), mobile-first layout, accessible contrast, SEO basics (titles, structured data for a dental clinic, sitemap).
- Reviews must be real and shown as the client supplies them. Do not generate testimonials.

### 5.2 Patient booking
1. Patient chooses a treatment, then a doctor (or "Any available doctor"), then a date, then a free slot. Only doctors who offer the chosen treatment are listed.
   - "Any available doctor" assigns one of the doctors who is free at that time. The assignment rule (for example, the doctor with the fewest bookings that day) is to be agreed with the client.
2. Patient verifies (Section 6 and 8).
3. Patient confirms name and phone.
4. The booking is created in one database call. A confirmation is sent.
5. "My appointments" lets the patient view, cancel or reschedule their own bookings.

### 5.3 Doctor and admin dashboards
- Each doctor sees a day and week calendar of **their own** appointments, with patient name, phone, treatment and notes.
- A clinic admin (for example the owner or reception) sees all four calendars, with a filter by doctor. Who gets this role is to be confirmed.
- Actions: confirm, cancel, reschedule, mark completed or no-show.
- Live updates when a new booking arrives, using Supabase Realtime (Postgres Changes is included on the free plan).
- Mobile-friendly, since the doctor will likely use a phone.

### 5.4 Availability management
Each doctor has their own availability. A doctor edits only their own, and an admin can edit anyone's.

- **Weekly rules:** for each weekday, one or more time ranges (for example Mon 10:00-13:00 and 17:00-20:00).
- **Exceptions:** a closed day (holiday, leave) or custom hours for a single date.
- **Treatment duration:** each treatment has a duration, which sets the slot length.
- Slots are generated on demand from rules, existing appointments and exceptions. They are not stored.

### 5.5 Google Business Profile integration (client confirmation required)

The client mentioned that the clinic has signed up for Google Business Profile. Confirm what has already been configured and which features the clinic wants to use. Do not assume that the profile is verified, fully configured, or eligible for every feature.

**Potential uses to discuss:**
- **Google Search and Maps visibility:** ensure the clinic's name, address, phone number, category and opening hours are accurate and consistent with the website.
- **Website link:** link the Business Profile to the clinic's new website.
- **Appointment link:** if available for the profile, add a direct link to the website's patient booking page. The website remains the booking system of record; Google should send patients to it rather than creating a separate booking workflow.
- **Reviews:** link patients to the clinic's Google reviews. Optionally show selected genuine reviews on the website with the clinic's approval. Automated review display through the Google Business Profile API is a separate enhancement and depends on API access and eligibility.
- **Photos and updates:** confirm whether the clinic wants to maintain photos, services, offers or posts on the profile.
- **Performance insights:** review available profile interactions, such as searches, website clicks, calls and direction requests. Confirm which metrics the client cares about.
- **Ownership and access:** the client should retain ownership of the Business Profile and grant the developer manager access if changes are required. Do not ask for or share the client's Google password.

**Do not include automated Google Business Profile API integration in the initial scope unless the client explicitly requests it.** Start with accurate profile details and links to the website and booking page; estimate API work separately.

## 6. Authentication design

### 6.1 Roles
- **Patient:** anyone who completes verification. Created automatically on first sign-in.
- **Doctor (4 accounts):** each created manually in the Supabase dashboard and linked to a row in the `doctors` table. A doctor sees only their own appointments.
- **Admin (optional):** a user listed in `clinic_admins` who sees all doctors' calendars. Needed only if the clinic wants an owner or reception view.
- Public sign-up creates only patients. Doctor and admin access is decided by the `doctors` and `clinic_admins` tables, not by how someone signed up.

### 6.2 Patient sign-in methods
- **Option A (email):** Google sign-in plus a one-time code sent to email.
- **Option B (WhatsApp):** phone number plus a one-time code sent on WhatsApp.

### 6.3 Email OTP behaviour (Option A)
- The client calls `signInWithOtp({ email })`, then `verifyOtp({ email, token, type: 'email' })`.
- Supabase sends a link by default. Add `{{ .Token }}` to both the "Magic link" and "Confirm sign up" email templates so every user gets a code. If a template still contains a link, users can use it.
- Resend gap per user defaults to 60 seconds. Code lifetime defaults to 1 hour and is configurable. Set it much shorter (for example 10 minutes).
- Code length is configurable (6 to 10 digits). A third-party guide says recent projects default to 8 digits, so check the setting before building the input box.
- Supabase's built-in email service is for testing only (2 emails per hour, and only to team members). **Custom SMTP is mandatory.** Resend offers an SMTP relay.
- The default limit with custom SMTP is 30 new users per hour, adjustable in the Auth rate-limit settings.

### 6.4 Session policy
- Long-lived sessions (for example 30 days) so returning patients rarely need a new code. This directly lowers email or WhatsApp cost.

## 7. Data model

```sql
create extension if not exists btree_gist;

create table doctors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id),
  full_name text not null,
  specialty text,
  bio text,
  photo_url text,
  display_order int not null default 0,   -- order on the team page
  active boolean not null default true
);

-- users who can see and manage all doctors (owner / reception), optional
create table clinic_admins (
  user_id uuid primary key references auth.users(id)
);

create table treatments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  duration_min int not null check (duration_min > 0),
  active boolean not null default true
);

-- which doctor offers which treatment
create table doctor_treatments (
  doctor_id uuid not null references doctors(id) on delete cascade,
  treatment_id uuid not null references treatments(id) on delete cascade,
  primary key (doctor_id, treatment_id)
);

create table availability_rules (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id),
  weekday smallint not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null check (end_time > start_time)
);

create table availability_exceptions (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id),
  on_date date not null,
  kind text not null check (kind in ('closed','custom')),
  start_time time,
  end_time time,
  note text
);

create table patient_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,                       -- contact number (verified only in Option B)
  created_at timestamptz not null default now()
);

create table appointments (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id),
  patient_id uuid not null references auth.users(id),
  treatment_id uuid not null references treatments(id),
  start_at timestamptz not null,
  end_at timestamptz not null,
  status text not null default 'confirmed'
    check (status in ('pending','confirmed','cancelled','completed','no_show')),
  notes text,
  created_at timestamptz not null default now(),
  check (end_at > start_at),
  -- database-level double-booking protection
  constraint no_overlap exclude using gist (
    doctor_id with =,
    tstzrange(start_at, end_at) with &&
  ) where (status in ('pending','confirmed'))
);
```

### Row-level security (summary)
- `appointments`: a patient can `select` only rows where `patient_id = auth.uid()`. A doctor can read and update only rows where `doctor_id` is their own. An admin can read and update all rows. Patients have no direct insert or update policy. They go through functions.
- `patient_profiles`: a patient reads and updates only their own row. A doctor can read the profiles of patients who have booked with them. An admin can read all.
- `treatments`, `doctor_treatments`, `availability_rules`, `availability_exceptions`: public read for active treatments, doctor-treatment links and rules. A doctor writes only their own availability, and an admin writes all.
- The exclusion constraint on `appointments` is per `doctor_id`, so two different doctors can be booked at the same time, but one doctor cannot be double booked.

### Database functions (security definer)
- `get_free_slots(p_date date, p_treatment uuid, p_doctor uuid default null)`: returns slot start times and the doctor offering each, with no patient data. When `p_doctor` is null it returns slots across all doctors who offer the treatment. Callable without login.
- `book_appointment(p_treatment uuid, p_start timestamptz, p_doctor uuid default null)`: runs as one transaction. If no doctor is given, it picks a doctor who is free at that time using the agreed assignment rule. It checks the slot is inside availability, in the future and respects a minimum lead time. It enforces a cap on upcoming active bookings per patient (suggested: 3), then inserts. The exclusion constraint rejects a clash, and the function returns a clear "slot just taken" error.
- `cancel_appointment(p_id uuid)`: allowed for the owning patient before a cut-off time, and for the appointment's doctor or an admin at any time.
- `current_doctor_id()` and `is_admin()`: small helper functions used by the row-level security policies.

### Time handling
- Store `timestamptz` (UTC). Interpret weekly rules and exceptions in `Asia/Kolkata`. Display in clinic time.

## 8. Verification channel: the open decision (D1)

### 8.1 Option A: Email OTP via Resend

**How it works:** Supabase Auth sends the code through Resend over SMTP. Confirmations are sent by the Next.js app through the Resend API.

**Resend plans (transactional):**

| Plan | Price | Emails/month | Daily limit | Overage per 1,000 |
|---|---|---|---|---|
| Free | $0 | 3,000 | 100 per day | none |
| Pro | $20/month | 50,000 | none | $0.90 |
| Pro | $35/month | 100,000 | none | $0.90 |

- Billing is monthly by card only. There is no free trial and no annual discount.
- On a paid plan, going over quota bills overage only if pay-as-you-go is switched on. Otherwise Resend asks you to upgrade.
- Pro includes 10 domains and no daily cap.
- Sent and received emails both count toward the quota.

**Capacity maths:** a fresh booking uses about 2 emails (one code, one confirmation). Free therefore supports roughly 50 fresh bookings a day, and on a busy day sending pauses. Long sessions and Google sign-in reduce the load. A clinic with 4 doctors is likely to see more bookings than a single-doctor clinic, so ask for the expected daily volume. If it is near or above about 40 fresh bookings a day, start on Pro.

**Pros:** no business verification or template approval, quick to set up, works for every patient with an email address.
**Cons:** emails can land in spam (SPF/DKIM must be set up on the clinic's domain), and the patient's phone number is not verified.

### 8.2 Option B: WhatsApp OTP via Meta Cloud API

**How it works:** patients sign in with their phone number. Supabase Auth generates the code and, through the **Send SMS hook**, hands the phone number and code to your endpoint (an Edge Function or a Next.js route). That endpoint sends the code as a WhatsApp authentication template through Meta's Cloud API. Supabase's built-in WhatsApp channel works only with Twilio, so going direct to Meta needs the hook.

**Cost (India, Meta rate card effective 1 Oct 2026):**
- **₹0.115 per delivered authentication message**, plus 18% GST (₹0.1357 in total).
- Only delivered messages are charged.
- The higher "authentication-international" rate (₹2.4971) applies only to businesses based outside India that send over 750,000 messages in 30 days. It does not apply to this clinic.
- Volume discounts start above 750,000 messages a month.

| OTPs per day | Per month | Monthly cost with GST |
|---|---|---|
| 20 | 600 | about ₹81 |
| 50 | 1,500 | about ₹204 |
| 100 | 3,000 | about ₹407 |

Go through Meta's Cloud API directly. A reseller adds its own markup (one reseller quoted adds ₹0.20 per message).

**Setup requirements:**
- Meta developer app and a WhatsApp Business Account with its own phone number.
- A payment method on the account.
- An approved authentication template. Meta fixes the wording: "[code] is your verification code", with optional security and expiry lines, and a copy-code or one-tap button.
- A permanent system-user access token (the quickstart token is temporary).
- Business verification to lift messaging limits.
- India-based businesses are being moved to INR billing, with a reported deadline of 31 Dec 2026 (third-party source). Set the account up in INR.

**Pros:** the phone number is verified, which the clinic can use to call patients with confidence. Delivery is reliable and patients see the code instantly. The same channel can later carry reminders.
**Cons:** longest setup, with approvals outside our control. Phone becomes the identity key, so Google sign-in would create a second, unlinked identity for the same person. In Option B, offer phone sign-in only.

### 8.3 Comparison

| | A: Email (Resend) | B: WhatsApp (Meta) |
|---|---|---|
| Running cost | Free, or $20/month Pro | About ₹0.1357 per code incl. GST |
| Setup effort | Low | High |
| Verified phone number | No | Yes |
| Identity key | Email | Phone |
| Google sign-in alongside | Yes | Not recommended |
| Hard daily cap | 100 emails on Free | None (pay per message) |
| Approval dependencies | Domain DNS only | Meta business verification and template approval |

### 8.4 Upgrade path from A to B
A logged-in patient can add and verify a phone number later with Supabase's phone-change flow, so launching with A does not block adding B.

### 8.5 Engineering recommendation
Launch with **Option A on Resend Free**, move to **Pro ($20)** if the 100/day cap is hit, and plan **Option B as phase 2** if the client wants verified phone numbers or WhatsApp reminders. Choose B first only if the client insists on verified phones on day one, and accept the extra setup time.

## 9. Security and privacy

- Authorisation lives in the database (row-level security and security-definer functions). The UI is never the only protection.
- Rate-limit code requests per user and per IP (Supabase Auth limits, plus Cloudflare Turnstile or a honeypot on the request form).
- Cap upcoming active bookings per patient.
- Idempotency key on booking submit, so a double tap creates one appointment.
- Double booking is blocked by the exclusion constraint.
- Doctor and admin accounts: no public sign-up path, allowlisted by the `doctors` and `clinic_admins` tables. Each doctor can reach only their own data. Use strong passwords and Supabase's basic MFA (included on the free plan).
- Store the minimum: name, contact, treatment, time. Do not store medical history or clinical notes in this system without a separate privacy review.
- Get the client's privacy policy and consent text reviewed before launch. Supabase offers HIPAA only as a paid add-on on higher plans, and this project does not store clinical records.
- Keep service-role keys on the server only, never in `NEXT_PUBLIC_` variables.
- Store secrets (Supabase service key, Resend key, Meta token) in Google Secret Manager, which App Hosting meters as one of its services, and never commit them to the repository.

## 10. Backups and reliability

- Supabase Free has no automatic backups and pauses a project after 1 week of inactivity. Pro keeps daily backups for 7 days and never pauses.
- If the client stays on Free, schedule a regular `pg_dump` and a keep-alive request, and tell the client about the risk in writing.
- Resend and Supabase both keep logs for debugging. Free retention is short (Resend logs 30 days, Supabase API and database logs 1 day).

## 11. Hosting, domain and monthly cost summary

### 11.1 Hosting: Firebase App Hosting (Google Cloud)

- Managed hosting for the Next.js app, built on Cloud Run. It requires the pay-as-you-go **Blaze plan** (a billing account with a card), but usage inside the monthly no-cost limits is free.
- **No-cost limits per month** (aggregated across projects on one billing account): 10 GiB outgoing bandwidth; Cloud Run 2 million requests, 180,000 vCPU-seconds and 360,000 GiB-seconds; Cloud Build 2,500 build-minutes; Cloud Logging 50 GiB per project; Secret Manager 6 active versions and 10,000 access operations; Artifact Registry 0.5 GB.
- **Rates past the limits:** bandwidth $0.15 per cached GiB or $0.20 per uncached GiB; Cloud Run CPU $0.000024 per vCPU-second, memory $0.0000025 per GiB-second, requests $0.40 per million; builds $0.006 per build-minute.
- **Cost controls (required before launch):** set a budget alert on the billing account and a Cloud Run spend cap, as Google recommends. A budget alert only notifies, so set the cap as well.
- **Cold starts:** Cloud Run scales to zero, so the first visit after a quiet period can be slow. Keeping one instance warm is optional and paid. It costs roughly $13/month for 1 vCPU and 1 GiB (my arithmetic from Google's idle rates of $0.0000025 per vCPU-second and per GiB-second, for a 30-day month).
- **Bandwidth:** the before/after gallery is the main risk to the 10 GiB limit. Serve optimised, appropriately sized images through the Next.js image component and keep original files small.
- **Region:** pick the closest region offered for App Hosting, and keep the Supabase project in the same part of the world.
- **Alternatives considered:** Vercel (the free Hobby plan is non-commercial only, Pro is paid), Azure Static Web Apps (Next.js hybrid rendering is in preview and the Free plan has no SLA), AWS Amplify (Basic is $0 but the site stops serving at its limits, Pro is $20/month).

### 11.2 Domain: GoDaddy

- Register it in the **client's name and email**, and turn on auto-renew.
- **Prices** (from a third-party blog dated December 2026, so confirm at checkout): `.com` is ₹83 in year one with a new-customer promo code and renews at ₹999/year. `.in` is ₹499 in year one and renews at ₹799/year.
- **WHOIS privacy:** sources disagree on whether it is free or a paid add-on. Check at checkout.
- Registrations are non-refundable apart from a short window (5 days according to one source), and transfers out are blocked for 60 days after registration.
- **DNS records needed:** the records that point the domain to App Hosting, plus SPF and DKIM for Resend if Option A is chosen.
- If renewal cost matters later, Cloudflare Registrar sells at cost with no renewal markup. The domain can be transferred after the 60-day lock.

### 11.3 Monthly cost summary

| Item | Free or included | Paid option |
|---|---|---|
| Firebase App Hosting | $0 inside the monthly limits (card on file) | Pay per use past the limits; optional warm instance about $13/month |
| Supabase | $0 (500 MB database, 50,000 monthly users, pauses after 1 week idle, no backups) | $25/month Pro |
| Resend (Option A) | $0 (100 emails/day) | $20/month Pro |
| WhatsApp OTP (Option B) | not free | ₹0.1357 per code incl. GST |
| Domain (GoDaddy) | year-one promo price | ₹999/year (`.com`) or ₹799/year (`.in`) at renewal |

If the client chooses Supabase Pro, the fixed monthly cost is about $25 plus the domain renewal. Hosting and email stay at $0 while usage is inside the free limits.

## 12. Delivery plan

1. **Foundation:** Next.js project, Supabase project, schema, RLS, seed data, Supabase client and sessions, Firebase project on the Blaze plan with a budget alert and spend cap.
2. **Public site:** design system, pages, team page and treatments from the database, performance and SEO pass.
3. **Auth:** custom SMTP, email templates with code, patient sign-in, doctor and admin accounts.
4. **Availability and slots:** per-doctor settings screens, `get_free_slots`, "any available doctor" assignment, timezone tests.
5. **Booking:** `book_appointment`, confirmations, patient "My appointments", abuse protection.
6. **Doctor and admin dashboards:** per-doctor calendar, admin view across all doctors, actions, live updates.
7. **Hardening:** RLS review, concurrency test of simultaneous bookings, mobile testing, backups, monitoring, custom domain and DNS (including email records), cost-alert check.
8. **Phase 2 (if chosen):** WhatsApp OTP and reminders.

## 13. Questions for the client

1. Option A (email) or B (WhatsApp) for patient verification? Is a verified phone number required on day one?
2. How many bookings a day does he expect? (This sizes the email quota.)
3. Is a monthly cost of about $25 for Supabase Pro acceptable? Is he comfortable with a card on file for Google Cloud billing (free inside the limits, with a spend cap)?
4. Which treatments are bookable, and how long is each?
5. Confirmed: 4 doctors. Does each have their own working hours, and does every doctor offer every treatment?
6. Cancellation and reschedule rules (cut-off time, limits)?
7. Who owns the GoDaddy domain, the Google Cloud billing account, the Supabase project, and the Resend and Meta accounts after handover?
8. Does he want reminders (email or WhatsApp)?
9. Should patients always choose a doctor, or also get an "Any available doctor" option? If so, how should the doctor be picked (for example, fewest bookings that day)?
10. Who needs to see all four calendars (owner, reception)? Should doctors see each other's schedules?
11. If a doctor goes on leave, should existing appointments be moved or cancelled, and should patients be notified?
12. Photos, specialties and short bios for each doctor, for the team page.

13. **Google Business Profile:** What exactly has the clinic signed up for — a verified Google Business Profile, a profile claimed on Google Maps but awaiting verification, or a Google Ads account? Can the client show the current profile?
14. Is the Google Business Profile verified, and who is its primary owner? Can the client add the developer as a manager without sharing their password?
15. Are the clinic's name, address, phone number, category and opening hours correct? Are all four doctors listed, or should the profile represent the clinic only?
16. Does the client want the new website linked from the Business Profile?
17. Does the client want an **Appointment / Book online** link on the profile that opens the website's booking page? Is any existing booking provider or appointment link already configured?
18. Does the client want Google reviews linked from the website, selected genuine reviews displayed on the website, or an automated review feed? Confirm that only authentic reviews will be used.
19. Does the client want help managing clinic photos, services, posts/updates, opening hours or other Business Profile information?
20. Which Business Profile insights matter to the client (for example, website clicks, calls, direction requests or search visibility)?
21. Is the client requesting any deeper Google integration, such as the Business Profile API, or is linking the profile to the website and booking page sufficient for launch?

## 14. Not verified yet (spike before committing)

- Whether the Send SMS hook (and phone sign-in configuration) is available on the Supabase Free plan, and whether Supabase still requires an SMS provider to be configured when the hook is used.
- Supabase documentation gives both 60 seconds and 1 hour as the phone code lifetime. Check the setting and its default.
- Exact default length of the email code on new projects (6 or 8 digits).
- Whether the Meta INR billing migration deadline of 31 Dec 2026 applies to this account.
- Which regions Firebase App Hosting offers, how Indian traffic is billed for bandwidth, and custom-domain setup on App Hosting (the cost page's last part was not read).
- Whether App Hosting supports the Next.js version and Server Actions used by the project. Check its docs before starting.
- GoDaddy prices come from a third-party blog. Confirm them at checkout, including the WHOIS privacy price.

## 15. Sources

- [Resend pricing](https://resend.com/pricing.md)
- [Resend free-plan limits](https://resend.com/docs/knowledge-base/resend-sending-limits)
- [Supabase pricing](https://supabase.com/pricing.md)
- [Supabase: passwordless email sign-in](https://supabase.com/docs/guides/auth/auth-email-passwordless)
- [Supabase: email templates](https://supabase.com/docs/guides/auth/auth-email-templates)
- [Supabase: custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
- [Supabase: auth rate limits](https://supabase.com/docs/guides/platform/rate-limits)
- [Supabase: production checklist](https://supabase.com/docs/guides/deployment/going-into-prod)
- [Supabase: Send SMS hook](https://supabase.com/docs/guides/auth/auth-hooks/send-sms-hook)
- [Supabase: phone login with Twilio (WhatsApp channel)](https://supabase.com/docs/guides/auth/auth-twilio)
- [Meta: WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- [Meta: authentication-international rates](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/authentication-international-rates)
- [Meta: authentication templates](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/authentication-templates/authentication-templates/)
- [WhatsApp OTP India rates, Oct 2026 (Whatchimp)](https://whatchimp.com/whatsapp-business-api-solutions/whatsapp-otp/)
- [WhatsApp India pricing, Oct 2026 (Messagify)](https://www.messagify.in/blog/whatsapp-api-pricing-india)
- [WhatsApp India pricing (ChatMaxima)](https://chatmaxima.com/whatsapp-api-pricing/india/)
- [Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)
- [Firebase App Hosting costs](https://firebase.google.com/docs/app-hosting/costs)
- [Cloud Run pricing](https://cloud.google.com/run/pricing)
- [GoDaddy pricing 2026 (Zoutons, third-party)](https://zoutons.com/news/godaddy-domain-pricing-2026-renewal-explained)
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/)
- [Google Business Profile Help](https://support.google.com/business/)
- [Google Business Profile: manage booking links](https://support.google.com/business/answer/7475773)
- [Google Business Profile APIs](https://developers.google.com/my-business)
- [Azure Static Web Apps: Next.js hybrid (preview)](https://learn.microsoft.com/en-us/azure/static-web-apps/deploy-nextjs-hybrid)
- [AWS Amplify pricing and spend limits](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html)
