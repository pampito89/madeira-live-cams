---
name: expert-landing-page
description: "Build, write, and optimize high-converting landing pages that sell personal services, niche experts, private guides, and content creators. Use when designing page structure, crafting the offer, writing conversion copy (single-language or multilingual), auditing CRO, or implementing a service landing page inside an existing website."
---

# Expert & Personal-Service Landing Page Skill

Use this skill to design, write, and optimize landing pages that sell a **person and a specific outcome** (private guides, drone/photo guides, consultants, creators, coaches) — not a generic commodity service.

## Reference Routing

Load the project-specific reference when working on the Madeira guide & drone content offer inside `madeira-live-cams`:
- [references/madeira-drone-guide.md](references/madeira-drone-guide.md) — Madeira Guide + Drone Filmmaker + Weather/Light Strategist positioning, 7-language i18n plan, `DESIGN.md` visual alignment, and exact integration points (`GuidePromoBanner.tsx`, `Layout.tsx`).

---

## Core Philosophy

1. **The offer beats the copy.** Better copy on a generic offer ("private tours") converts slowly. A sharp, differentiated offer ("weather-timed private routes + cinematic 4K drone video of you") with clear copy converts immediately.
2. **People buy the person first.** For any 1-on-1 service where the client spends hours with you, trust, personality, and visual proof matter more than clever slogans.
3. **Sell the outcome, not the format.** Lead with what the client experiences and takes home, not a dry list of hours and vehicle specs.
4. **One page, one primary conversion goal.** Every section must either build desire, establish trust, remove an objection, or prompt the next step. Remove anything that creates decision paralysis.
5. **No unsupported claims or AI clichés.** Never invent reviews, ratings, tour counts, or fake urgency. Avoid AI tells ("it's not just X, it's Y", "elevate your journey", "unlock unforgettable memories"). Use concrete facts, real timestamps, real conditions, and real deliverables.
6. **Zero repetition across sections (Single Source of Fact).** NEVER repeat the same theses, bullets, pickup details, or package inclusions in multiple sections of the same page. Each section owns ONE distinct job: Hero states the promise & top 4 metrics; About tells the human story only (never add an accordion under the bio repeating Hero/Pricing theses); Routes show geography; Showreel proves visual quality; Process Infographic shows the unique flow of the day; Pricing owns the numbers & inclusions (never duplicate card bullets in a second strip underneath); FAQ answers only *new* objections not already covered above. Before shipping any landing page, audit every section against every other section and cut all duplicate points.

---

## Step 1: Intake & Offer Framing (Before Writing Copy or Code)

Confirm or infer from project context before building:
1. **Who is the ideal buyer?** (2–3 high-intent segments + who this is *not* for).
2. **What is the unfair advantage / differentiator?** (What separates this expert from mass-market alternatives?)
3. **What are the exact deliverables?** (Time, format, tangible outputs such as edited Reels + raw footage, turnaround time, logistics included).
4. **What is the primary conversion action?** (WhatsApp/Telegram message with pre-filled intent, short inquiry form, or booking calendar).
5. **Traffic & placement context:** Standalone page vs. embedded route inside an existing site (inherits header/footer, must still feel like a focused sales page).
6. **Language & localization:** Which language is the primary source of truth, and which locales require native adaptation (not stiff literal translation).

---

## Step 2: High-Converting Page Architecture (8-Section Blueprint)

Follow this psychological sequence. Adapt section length to ticket price (higher price = deeper proof and objection handling):

### 1. Hero (5-Second Clarity Test)
Must answer in 5 seconds: **What is this? Who is it for? What do I get? What do I click?**
- **Eyebrow / context badge:** Location + specialty (e.g., `Madeira · Private Guide & Drone Filming`).
- **Outcome headline (`h1`):** Concrete transformation + differentiator. Pattern: `[Desired experience/result] — [key differentiator / without main pain]`.
- **Subheadline:** 1–2 sentences explaining *how* it works and what the client receives.
- **Primary CTA + low-friction reassurance:** Specific action verb (*"Перевірити вільні дати"* / *"Check available dates"* / *"Написати в WhatsApp"*), never generic *"Submit"* or *"Learn more"*. Add a micro-line underneath reducing friction (e.g., *"Відповідаю протягом кількох годин · без передоплати за консультацію"*).
- **Visual anchor:** Real footage/photo of the expert or real clients in the environment (looping muted video or high-impact visual frame). Never generic stock imagery.

### 2. Instant Proof & Authority Strip (Above or Right Below the Fold)
3–4 scannable trust signals using real, verifiable facts:
- Niche proof (e.g., live weather/webcam tracking, legal drone operation, local resident expertise, fast 48h delivery, languages spoken).
- Real metrics/ratings *only if verified*; otherwise use **process-based credibility** (real footage, exact workflow, live tools built by the expert).

### 3. Visual Proof / Showreel (Show, Don't Tell)
For visual or experiential services, proof must come **before** pricing:
- 3–4 real examples (vertical Reels / 4K stills / short looping clips) with **contextual captions** proving expertise: location, exact time of day, weather/crowd context, and shot type.
- Helps the visitor picture *themselves* inside the result.

### 4. Contrast Section ("Standard Option vs. Working With Me")
Reframe the category so the visitor stops comparing price against mass-market commodities:
- **Left (Commodity / DIY):** Fixed schedule, peak-hour crowds, arriving in fog/bad light, rushed 5-minute stops, awkward phone selfies.
- **Right (This Expert):** Dynamic route adjusted to live weather/light, quiet timing windows, cinematic drone + ground filming while you stay present in the moment.

### 5. Meet the Expert (Human Connection)
- Real photo of the expert in action (e.g., holding the drone/camera on location) + optional 30–60s intro video.
- Short, grounded story in first person: why you do this, what you obsess over (timing, light, hidden spots, comfort), languages you speak, and what working with you feels like.
- Warmth + competence beats corporate third-person bios.

### 6. Packages / Formats (2–3 Scannable Options)
Eliminate ambiguity with clear cards (mark 1 as recommended if appropriate):
- **Who it's for** (1 line).
- **Duration & scope** (half-day / full-day / custom).
- **Exact deliverables** (e.g., edited vertical Reels + horizontal 4K highlight + raw files, delivery timeframe).
- **What's included** (route planning, weather monitoring, pickup/transport if applicable, drone filming).
- **Pricing transparency:** Exact price, *"from €X"*, or clear *"custom quote"* — never hide the structure completely if it creates friction.
- Each card links straight to the CTA with the selected package pre-filled in the message/form.

### 7. How It Works (3–4 Steps)
Remove the fear of "what happens after I message you?":
1. Send your dates, group size, and desired vibe/goals.
2. Before the tour, we check live weather/webcams and lock the optimal route and timing.
3. Enjoy the day at your pace while I handle logistics, timing, and filming.
4. Receive your raw footage and edited videos within the promised turnaround.

### 8. Objection-Handling FAQ + Final CTA
Answer the real silent doubts that stop bookings:
- Weather / wind / rain contingency (especially critical for outdoor & drone services).
- *"We've never posed on camera / we feel awkward"* → natural candid direction.
- Legal / safety / permits (e.g., drone flight rules).
- Booking, deposit, cancellation, and delivery format (edited vs. raw).
- **Final CTA block:** Restate the core promise + direct messenger buttons (WhatsApp / Telegram) and/or minimal inquiry form (max 3–4 fields).

---

## Step 3: Copywriting & Localization Rules

### Headline & Microcopy Patterns
- **Specific > clever:** *"Зйомка з дрону на світанку без натовпів"* beats *"Відкрийте магію моменту"*.
- **Name the time/cost clearly:** *"4 години · 1–2 локації · готові кадри за 48 год"* lowers activation cost.
- **Disqualify gently:** Explicitly state who loves this format (couples, creators, aesthetic travelers who want quality over rushing 10 tourist traps).
- **Pre-filled messenger intents:** Every WhatsApp/Telegram link should pass a context-aware pre-filled message (including selected package name and page language) so the user doesn't stare at a blank chat box.

### Multilingual Discipline (i18n)
When building for multiple languages:
1. Write and polish the **primary language first** (e.g., Ukrainian) until the offer, rhythm, and emotional clarity are sharp.
2. **Transcreate, do not word-for-word translate** into secondary locales — preserve persuasive punch, natural idioms, and culturally appropriate tone (e.g., polite vs. casual address).
3. Keep CTA button labels concise across all languages so buttons do not wrap awkwardly on mobile (especially German, French, Polish, Ukrainian).
4. Localize pre-filled WhatsApp/Telegram texts per locale.

---

## Step 4: CRO & UI/UX Checklist (Before Shipping)

- [ ] **5-second test:** Headline, value prop, and primary CTA visible above the fold on both mobile (`390px`) and desktop (`1280px+`).
- [ ] **Visual hierarchy:** Generous spacing, clear typography scale, scannable cards/bullets — no walls of text.
- [ ] **Open-canvas feel:** Avoid unnecessary nested boxes inside boxes; let imagery/video breathe.
- [ ] **Mobile-first ergonomics:** Touch targets ≥ 44px, fast-loading compressed media (`loading="lazy"` below the fold, `poster` on videos), optional sticky bottom CTA bar on mobile after scrolling past Hero.
- [ ] **Navigation hygiene:** If hosted inside a larger site, keep the page focused — no distracting unrelated promos inside the sales flow; hide or avoid duplicating the footer promo banner *on the landing page itself*.
- [ ] **Zero placeholder lies:** Mark any missing real assets (videos, photos, prices, testimonials) cleanly as TODOs or use honest process/real-capability sections rather than fake reviews.
- [ ] **SEO & sharing metadata:** Localized `<title>`, `<meta name="description">`, Open Graph image/title, canonical URL, and `hreflang` links if multilingual.
- [ ] **Analytics / conversion tracking:** Track CTA clicks (WhatsApp, Telegram, package selection) if analytics are present.

---

## Output Modes

When invoked, adapt to what the user asks for:
1. **Strategy & Copy Draft:** Produce the offer framing, section-by-section wireframe, and persuasive copy in the primary language first, plus 2–3 headline/CTA alternatives.
2. **Full Implementation:** Build the page cleanly inside the repository's tech stack, design system, navigation, footer links, and i18n catalogs, then verify build/tests/responsive layout.
3. **CRO Audit:** Diagnose an existing landing page across Value Prop, Headline, Visual Proof, CTA Hierarchy, Friction, and Objections, returning Quick Wins, High-Impact Changes, and Copy Alternatives.
