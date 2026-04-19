# 🏗️ Sky Construction Real Estate — Implementation Plan

A professional, bilingual (Arabic/English) landing page for **Sky Construction Real Estate** designed to generate leads, showcase projects and educational articles, embed Facebook videos, and build trust with potential clients.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 16** (App Router) | Framework, SSR, Routing |
| **TailwindCSS 4** | Styling & Responsive Design |
| **Framer Motion** | Animations & Micro-interactions |
| **next-intl** | Arabic / English Localization + RTL |
| **React Icons** | Iconography |
| **React Hook Form + Zod** | Lead capture form validation |

---

## Important Notes

> [!IMPORTANT]
> **Asset Paths:** Company data references `logo.png` / `hero.png`, but actual files in `/public` are `logo.jpg` / `hero.jpg`. We use the existing `.jpg` files.

> [!WARNING]
> **Facebook Videos:** The 3 `fb.watch` short links work with Facebook's embed plugin, but **videos must be set to Public** on Facebook for visitors to see them.

> [!NOTE]
> **Single Testimonial:** Only one testimonial was provided. The carousel simplifies to a centered quote card. Adding more testimonials later will automatically reactivate the carousel.

---

## Page Sections

| # | Section | Purpose |
|---|---|---|
| 1 | **Sticky Navbar** | Navigation + logo + CTA button always visible |
| 2 | **Cinematic Hero** | Full-screen hero image + bold headline + CTA |
| 3 | **Trust Bar** | Animated counter stats (100+ projects, 50+ clients, 10+ years, 5+ awards) |
| 4 | **About / Who We Are** | Company bio and story |
| 5 | **🎬 Video Showcase** *(NEW)* | Lazy-loaded Facebook video embeds (3 videos) |
| 6 | **Services Grid** | 7 real services with interactive cards |
| 7 | **Articles & Portfolio** *(restructured)* | Article-style project cards with "Read More" |
| 8 | **How We Work (Process Timeline)** | Step-by-step animated timeline |
| 9 | **Testimonials** | Single real client review (expandable to carousel) |
| 10 | **Cost Estimator CTA** | "Get a Free Estimate" banner |
| 11 | **Lead Capture / Contact Form** | Form + WhatsApp + Google Map |
| 12 | **Footer** | Links, social media (FB, IG, TikTok, WhatsApp), contact info |

---

## Design System / Color Palette

```
Primary:     #0F1B2D (Dark Navy)        — headers, navbar bg
Secondary:   #D4A017 (Construction Gold) — CTAs, accents, highlights
Neutral:     #F5F5F0 (Warm Concrete)     — backgrounds
Dark:        #1A1A2E (Deep Dark)         — footer, dark sections
Text:        #333333 (Charcoal)          — body text
White:       #FFFFFF                     — cards, contrast
```

---

## Phased Implementation

### Phase 1: Foundation & Branding Update
> **Status:** ✅ **Done** — `package.json` renamed to `sky-construction`; `en.json` / `ar.json` updated for Metadata, Hero, About, Contact copy, Footer; Navbar & Footer use `/logo.jpg`; Hero uses `/hero.jpg`; contact phone `+20 10 555 27262`, email `elsaedelmasri@gmail.com`, New Cairo address; social row is Facebook · Instagram · TikTok · WhatsApp (profile URLs are generic placeholders — replace with real links when available); layout SEO/JSON-LD uses **Sky Construction Real Estate** and **Egypt**.

> **Goal:** Replace all "Apex Build" / UAE placeholder branding with real Sky Construction Real Estate data across the entire project.

**Files to modify:**

- `package.json` — Rename `"name": "law-office"` → `"name": "sky-construction"`

- `src/messages/ar.json` — Full content replacement:
  - `Metadata` → title: "Sky Construction Real Estate | نبني بثقة", keywords: مقاولات, تشطيبات, القاهرة الجديدة, تسويق عقاري
  - `Hero` → headline from company bio: اسم يليق بثقة عملائنا
  - `About` → lead text from bio, mission/vision adapted for Sky
  - `TrustBar` → labels: مشاريع, عملاء, سنوات خبرة, جوائز
  - `ContactForm` → address: القاهرة الجديدة, phones, email updated
  - `Footer` → copyright: Sky Construction Real Estate, address updated

- `src/messages/en.json` — Same structural changes, English translations

- `src/components/Navbar.tsx` — Replace "Apex Build" badge with Sky Construction logo image (`/logo.jpg` via `next/image`)

- `src/components/Footer.tsx`:
  - Replace `SOCIAL` array links → real Facebook, Instagram, TikTok, WhatsApp URLs
  - Replace icons: `FaLinkedinIn` → `FaTiktok`, `FaYoutube` → `FaWhatsapp`
  - Replace hardcoded "A" badge + "Apex Build" → Sky Construction logo + name
  - Replace hardcoded phone: `+971...` → `+201055527262`
  - Replace hardcoded email: `hello@apexbuild.example` → `elsaedelmasri@gmail.com`

---

### Phase 2: Trust Bar & Services Update
> **Status:** ✅ **Done** — Trust bar shows **+100** projects, **+10** years, **+50** clients, **+5** awards with updated EN/AR labels; Services expanded to **7** offerings (general contracting, engineering consulting, real estate marketing, finishing & décor, permits & licensing, planning & execution, full supervision) with matching copy in both languages.

> **Goal:** Update stats to real milestones and services to match the company's actual offerings.

**Files to modify:**

- `src/components/TrustBar.tsx` — Update stat values and keys:
  - `500` → `100` (projects), label stays
  - `20` → `10` (years), label stays
  - `150` engineers → `50` clients (new key: `clients`)
  - `1M` sqm → `5` awards (new key: `awards`)

- `src/messages/ar.json` — Update `TrustBar` labels:
  - `engineers` → `clients`: "عملاء راضين"
  - `sqm` → `awards`: "جوائز حصلنا عليها"

- `src/messages/en.json` — Same label updates in English

- `src/components/Services.tsx` — Update service keys from 6 to 7:
  1. `general` — المقاولات العامة (General Contracting)
  2. `consulting` — الاستشارات الهندسية (Engineering Consulting)
  3. `marketing` — التسويق العقاري (Real Estate Marketing)
  4. `finishing` — التشطيبات والديكور (Finishing & Décor)
  5. `licensing` — استخراج التراخيص (License Extraction)
  6. `planning` — التخطيط والتنفيذ (Planning & Execution)
  7. `supervision` — الإشراف الكامل على المشروع (Full Project Supervision)

- `src/messages/ar.json` & `en.json` — Update `Services` section with 7 real services, titles, and descriptions

---

### Phase 3: Facebook Video Showcase (NEW Section)
> **Status:** ✅ **Done** — `VideoShowcase.tsx` with gradient placeholders, play-to-activate iframes, three `fb.watch` URLs; `Videos` strings in EN/AR; section on the page between About and Services.

> **Goal:** Create a lazy-loaded Facebook video section that streams videos from Facebook CDN with zero performance impact.

**Strategy: Lazy-loaded Facebook Embed**
```
┌─────────────────────────────────────────────────┐
│  Initial Load (zero bandwidth cost):            │
│  ┌──────────────┐┌──────────────┐┌────────────┐ │
│  │  Thumbnail   ││  Thumbnail   ││  Thumbnail │ │
│  │   ▶ Play     ││   ▶ Play     ││   ▶ Play   │ │
│  └──────────────┘└──────────────┘└────────────┘ │
│                                                 │
│  On Click → Replace with Facebook <iframe>      │
│  Video streams from Facebook CDN, not our server│
└─────────────────────────────────────────────────┘
```

**Files to create:**

- `src/components/VideoShowcase.tsx`:
  - Grid of 3 video cards (1 col mobile → 3 cols desktop)
  - Each card: styled gradient placeholder with animated play button overlay
  - `useState` tracks which videos are "activated"
  - On click: swap placeholder with Facebook iframe: `https://www.facebook.com/plugins/video.php?href={encodedUrl}&show_text=false&autoplay=true`
  - Framer Motion `Reveal` animation on scroll

  Videos:
  1. `https://fb.watch/GAnhwbbiAM/`
  2. `https://fb.watch/GAnjfuriQc/`
  3. `https://fb.watch/GAnkUYmu6R/`

**Files to modify:**

- `src/messages/ar.json` — Add `Videos` section keys: eyebrow, title, subtitle, playButton
- `src/messages/en.json` — Same in English
- `src/app/[locale]/page.tsx` — Import & add `<VideoShowcase />` between `<About />` and `<Services />`

---

### Phase 4: Articles & Portfolio (Restructured Projects)
> **Status:** ✅ **Done** — `Projects.tsx` uses three article cards with local images, excerpt, modal with `fullText` paragraphs; `Projects` messages updated (no filters); EN/AR copy for articles.

> **Goal:** Replace the filterable project gallery with article-style portfolio cards using real company content.

The company provided 3 detailed Arabic articles about construction licensing and project delivery — not traditional project photos. The section transforms from a gallery to an **educational content + portfolio** section.

**Files to modify:**

- `src/components/Projects.tsx` — Major restructuring:
  - Remove category filter tabs (not applicable)
  - Replace gallery grid with article cards
  - Each card: project image (`/public/project-{n}.jpg`) + article title excerpt + "Read More" button
  - Click "Read More" → expand to show full article text (modal or inline expand)
  - Keep `AnimatePresence` for smooth expand animations
  - 3 articles from company data

- `src/messages/ar.json` — Update `Projects` section:
  - Remove `filters` and `categories`
  - Replace `items` with 3 article entries (title, excerpt, fullText)
  - eyebrow: "مقالات ومشاريعنا", title: "معرفة وخبرات نشاركها معك"

- `src/messages/en.json` — English translations for article titles/excerpts

---

### Phase 5: Testimonials & Contact Updates
> **Status:** ✅ **Done** — Single testimonial card with `/testimonial-1.jpg`, Sky Construction copy in EN/AR; contact block shows two phone lines, green WhatsApp CTA, EGP budget ranges, New Cairo map embed; footer uses translated phones and email.

> **Goal:** Replace fake testimonials with the real one, update all contact information.

**Files to modify:**

- `src/components/Testimonials.tsx`:
  - Simplify from multi-slide carousel to single centered testimonial card
  - Remove `SLIDE_IDS` array and autoplay logic (not needed for 1 item)
  - Use real photo from `/testimonial-1.jpg` instead of Unsplash URLs
  - Keep the styled quote card design with star rating

- `src/messages/ar.json` — Update `Testimonials.items`:
  - Single item `a` with real Arabic quote text
  - Name: "عميل سابق" (or extract from the review if available)

- `src/messages/en.json` — English translation of testimonial

- `src/components/ContactForm.tsx`:
  - Update hardcoded contact info: 2 phone numbers, WhatsApp number, email
  - Add WhatsApp quick-contact button (green branded)
  - Update Google Maps embed URL to the real Sky Construction location
  - Adjust budget ranges for Egyptian market context (EGP instead of USD)

---

### Phase 6: Hero & About Section
> **Status:** ✅ **Done** — Hero already uses local `/hero.jpg`; About image switched from Unsplash to local `/project-1.jpg`; copy remains in translation files.

> **Goal:** Ensure hero and about sections use real imagery and text.

**Files to modify:**

- `src/components/Hero.tsx`:
  - Verify hero background uses `/hero.jpg` (local image, not Unsplash)
  - If still using a URL, switch to `next/image` with local file

- `src/components/About.tsx`:
  - Content updates come entirely from translation files (no structural changes)
  - Verify image uses a real team/site photo if available

---

### Phase 7: Polish, Responsive Design & RTL Fine-tuning
> **Status:** ✅ **Done (automatable parts)** — `scroll-behavior: smooth` (respects reduced motion); Open Graph + Twitter card images via `/hero.jpg` and localized `ogImageAlt`; next/image + `sizes` across sections; video iframes only mount on play. **Manual:** breakpoint testing, Lighthouse, and Facebook embed visibility remain for you in the browser.

> **Goal:** Final pass for pixel-perfect responsive design, RTL fixes, and performance.

**Tasks:**
- Test all sections on mobile (375px), tablet (768px), desktop (1280px+) *(manual)*
- RTL layout fixes for Arabic locale (flipped paddings, margins, text alignment) *(ongoing; logical properties used where applicable)*
- Verify Facebook video embeds load correctly and don't block initial paint
- Image optimization (next/image, WebP format, proper `sizes` attribute)
- Lighthouse audit (Performance, Accessibility, SEO) *(manual)*
- Meta tags and SEO setup (title, description, Open Graph for Sky Construction)
- Smooth scroll behavior between sections
- Verify lazy-loading of video iframes only triggers on user click

---

## Verification Plan

### Automated
```bash
npm run build   # Zero build errors
npm run lint    # No lint warnings
```

### Visual / Browser Testing
```bash
npm run dev
```
1. `http://localhost:3000/ar` — All Arabic content shows Sky Construction data
2. `http://localhost:3000/en` — All English content shows Sky Construction data
3. Navbar shows Sky Construction logo (not "Apex Build")
4. TrustBar shows `100+`, `50+`, `10+`, `5+` stats with correct labels
5. Services section shows 7 real services
6. Video Showcase shows 3 thumbnails, clicking loads Facebook iframe
7. Articles section shows 3 article cards with real images and expandable text
8. Testimonials shows single real quote with photo
9. Contact section: correct phones, email, WhatsApp button, Google Maps embed
10. Footer: correct social links (Facebook, Instagram, TikTok, WhatsApp)
11. RTL layout correct in Arabic
12. Responsive at 375px, 768px, 1440px breakpoints

### Manual / User Testing
- Deploy to Vercel preview and test on actual mobile devices
- User reviews design aesthetics and provides feedback
- User confirms Arabic text is accurate and natural
- User verifies Facebook videos are accessible (Public visibility)
