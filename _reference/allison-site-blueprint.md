# Awakening Aphrodite — Allison's Draft Website Audit & Rebuild Blueprint

**Source Domain Audited:** [awakening-aphrodite-movement.smoothemu.chatgpt.site](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/about/)

**Audit Date:** November 30, 2026

**Audit Mode:** Live browser, read-only, strictly within `awakening-aphrodite-movement.smoothemu.chatgpt.site` (no form submissions; no external payment or sign-in links clicked).

**Total Internal Pages Discovered:** 15 (14 linked in the global footer + `/collaborate/` linked from `/connect/`).

## 1. Site Architecture & Complete Page Inventory

| \# | URL Path | Nav / Footer Label | Primary Theme | Entry Points | 
| ----- | ----- | ----- | ----- | ----- | 
| 1 | [`/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/) | Home (Logo) | Rose & Plum (Main) | Header logo, Footer | 
| 2 | [`/about/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/about/) | Vision / Our vision | Rose & Plum (Main) | Top nav, Footer, Home CTA | 
| 3 | [`/kauai/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kauai/) | Kauaʻi pilot | Forest & Cream (Sub-site) | Top nav, Footer, Home & Sanctuaries CTAs | 
| 4 | [`/eros/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/eros/) | Embodiment & consent | Rose & Plum (Main) | Top nav, Footer, Kauaʻi utility bar | 
| 5 | [`/chakras/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/chakras/) | The chakras | Rose & Plum (Main) | Top nav, Footer, Kauaʻi utility bar | 
| 6 | [`/sacred-neurophysiology/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sacred-neurophysiology/) | Sacred Neurophysiology | Rose & Plum (Main) | Footer, In-page CTAs | 
| 7 | [`/sanctuaries/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sanctuaries/) | Sanctuaries | Rose & Plum (Main) | Footer, Foundational Vision CTAs | 
| 8 | [`/offerings/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/offerings/) | Care & offerings / Explore the work | Rose & Plum (Main) | Top nav, Footer | 
| 9 | [`/institute/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/institute/) | Institute | Rose & Plum (Main) | Footer, Offerings CTA | 
| 10 | [`/team/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/team/) | Our people | Rose & Plum (Main) | Footer | 
| 11 | [`/co-create/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/co-create/) | Co-create | Rose & Plum (Main) | Top nav, Footer, Invitation CTAs | 
| 12 | [`/technology/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/technology/) | Technology & AI | Rose & Plum (Main) | Footer | 
| 13 | [`/connect/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/connect/) | Connect | Rose & Plum (Main) | Footer, Offerings CTA | 
| 14 | [`/kit/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kit/) | Equipment fund | Rose & Plum (Main) | Footer, Home CTA | 
| 15 | [`/collaborate/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/collaborate/) | Collaborator Questionnaire | Rose & Plum (Main) | `/connect/` CTA (not in top nav or footer) | 

External links in the top navigation:

* `Anahita` → [`https://www.anahita.health/`](https://www.anahita.health/)

* `Donate` (outlined button) → [`https://www.omprakash.org/global/awakening-aphrodite`](https://www.omprakash.org/global/awakening-aphrodite)

## 2. Visual Design System (Static HTML/CSS Rebuild Spec)

> **Note on CSS Tokens:** Browser DevTools/computed style inspection was unavailable in read-only mode. Color swatches and font pairings below reflect direct visual inspection with recommended CSS custom property names and approximate hex values for rebuilding in static HTML/CSS.

### 2.1 Color Palette

| Role | CSS Variable Suggestion | Visual Description | Approximate Hex (Visual Estimate) | Where Used | 
| ----- | ----- | ----- | ----- | ----- | 
| Primary Light Background | `--bg-cream` | Warm cream / ivory off-white | `#FAF6F0` | Primary content sections, header, footer | 
| Pure White Surface | `--bg-white` | Crisp pure white | `#FFFFFF` | Top Symbols banner, symbol cards, `/kit/` product cards, `/kauai/` inquiry form card | 
| Soft Blush / Rose Tint | `--bg-blush` | Very soft blush / pale rose-cream | `#F6EFEA` | Alternate grid bands (`/institute/`, `/team/`, `/offerings/`, `/sacred-neurophysiology/`), callout boxes | 
| Pale Sage-Olive Cream | `--bg-sage` | Muted pale sage / olive-grey tint | `#EFF1EC` | `The Complete Foundational Vision` sections; alternate content bands on `/kauai/` | 
| Warm Sand / Stone | `--bg-stone` | Darker warm sand / stone beige | `#EAE2D6` | `A Living Question at the Heart of Awakening Aphrodite` band; `The Sacred Heart` on `/kauai/` | 
| Main Dark Accent Band | `--bg-plum` | Deep muted plum / aubergine-burgundy | `#3B1E2E` | Contrasting editorial bands on main site, table headers (`/kit/`, `/chakras/`), global pre-footer | 
| Kauaʻi Dark Accent Band | `--bg-forest` | Deep botanical forest green | `#1E3A2F` | Contrasting editorial bands & primary form CTA on `/kauai/` | 
| Primary Text (Light BG) | `--text-primary` | Deep charcoal-plum / espresso brown | `#2A1F24` | Headlines and body copy on light surfaces | 
| Muted Text (Light BG) | `--text-muted` | Warm taupe-gray / muted plum-gray | `#66585E` | Captions, footnotes, helper text, secondary copy | 
| Primary Text (Dark BG) | `--text-on-dark` | Crisp warm white / cream | `#FAF6F0` | Headlines and body copy on plum/forest sections | 
| Muted Text (Dark BG) | `--text-on-dark-muted` | Soft cream / muted rose-cream | `#D8CDD2` | Secondary copy and captions on dark surfaces | 
| Eyebrow / Rule Accent | `--accent-ochre` | Muted gold / olive-ochre | `#9A7D4E` | Uppercase wide-tracked eyebrows, callout left borders | 
| Italic Serif Emphasis | `--accent-rose` | Dusty rose / mauve-plum | `#9E5A70` | Italicized display words in `h1` hero headlines (*Aliveness.*, *field of care.*, *unfold.*, *feel alive.*, *are.*, *here.*, *become.*) | 
| Hairline Divider / Border | `--border-subtle` | Thin 1px warm taupe-grey | `#DED6CE` | Header bottom border, section dividers, card borders, grid item top rules | 

**Interactive Footer Theme Switcher (`Color mood`):**

The main-site footer includes a 3-pill selector that switches the site's accent palette:

1. `Rose & plum` *(default active on main site)*

2. `Forest & cream` *(matches the `/kauai/` botanical green aesthetic)*

3. `Pearl & lavender` *(softer light/lavender variant)*

### 2.2 Typography

| Element | Font Style | Suggested Google Fonts Stack | Styling & Hierarchy | 
| ----- | ----- | ----- | ----- | 
| Display / `h1`–`h3` / Pull Quotes | Classical high-contrast editorial serif | `'Cormorant Garamond', 'Playfair Display', Georgia, serif` | Regular (400) or Light (300); generous line-height (`1.15–1.25`); key final word often set in italic `--accent-rose` | 
| Body Copy | Clean humanist / geometric sans-serif | `'Inter', 'DM Sans', 'Plus Jakarta Sans', sans-serif` | Regular (400), `16px–17px`, line-height `1.65–1.75`, max reading measure `~65ch` | 
| Eyebrows / Kicker Labels | Uppercase sans-serif | Same as body sans-serif | `11px–12px`, `letter-spacing: 0.14em–0.18em`, uppercase, `--accent-ochre` (or soft cream on dark bands) | 
| Navigation & Buttons | Clean sans-serif | Same as body sans-serif | `13px–14px`, medium weight (500); buttons use sharp/minimal border-radius (`2px–4px`) with generous horizontal padding | 
| Tables & Captions | Clean sans-serif | Same as body sans-serif | Tables: dark plum header row with uppercase white text; captions: `12px–13px` muted text below images | 

### 2.3 Layout & UI Component Patterns

* **Main Navigation Bar (Sticky/Top):** Warm cream (`--bg-cream`) with a 1px bottom border (`--border-subtle`).

  * **Left:** Circular sacred-geometry mandala emblem + serif wordmark `Awakening Aphrodite` + small tracked uppercase tagline `HEALING · BELONGING · ALIVENESS`.

  * **Right:** Horizontal nav items (`Vision`, `Kaua'i pilot`, `Embodiment & consent`, `The chakras`, `Care & offerings`, `Anahita`, `Co-create`) + rectangular outlined `Donate` button.

* **Kauaʻi Dual-Tier Header (`/kauai/` only):**

  * **Top Utility Bar (Dark Plum):** `← Awakening Aphrodite · Main website` on left; `The chakras`, `Embodiment & consent`, `Donate & newsletter`, `Anahita` on right.

  * **Sub-Header (Warm Cream):** `AWAKENING APHRODITE / THE KAUA'I COMMUNITY VISION` on left; in-page anchor links (`Vision`, `Community life`, `Thresholds`, `The spaces`, `Co-create`) on right.

* **Hero Pattern (Main Site):** Asymmetric 2-column split (eyebrow + large serif `h1` with italic rose emphasis word on left; lead/body copy + primary solid plum CTA and/or outlined secondary CTA on right), typically followed by a full-width rounded AI-concept landscape image or 3-panel vertical triptych with a muted caption below.

* **Hero Pattern (`/kauai/`):** Full-bleed sunset architectural rendering above a deep forest-green intro block with scroll-down CTA (`Discover the vision ↓`).

* **Buttons:**

  * *Primary (on light):* Solid `--bg-plum` (or `--bg-forest` on `/kauai/`), white text, minimal corner radius.

  * *Secondary (on light):* Transparent background, 1px `--bg-plum` border, dark plum text.

  * *Primary/Secondary (on dark):* Outlined 1px white/cream border with white text; solid cream/white button with dark plum text in the pre-footer.

* **Recurring Content Patterns:**

  * *2-Column Editorial Split:* Eyebrow + headline on left; lead paragraph + body paragraphs + optional underlined link on right.

  * *Numbered Grids:* 2×2, 3-column, or 4-column grids with a thin 1px top border above each item and uppercase numerals (`01`, `02`, `03` or `01 / LAND`).

  * *Callout Boxes:* Soft blush background with a thick dark-plum left accent border (e.g., `Concept stage` disclaimer on `/institute/`).

  * *Accordions:* Expandable `<details>`-style rows used on `/chakras/` (7 chakras), `/sacred-neurophysiology/` (7 chakras), and `/kauai/` (8 FAQs).

  * *Data Tables:* Dark-plum header bar with uppercase white column labels and light alternating/bordered rows (`/kit/`, `/chakras/`, `/sacred-neurophysiology/`).

* **Imagery Style:** Warm, sunlit AI-generated architectural and nature concept renderings consistently labeled with transparency captions (e.g., `AI-created concept · ...`), paired with circular line-art sacred-geometry emblems, Dr. Allison Mulcahy's portrait photo, and representative manufacturer product photos on `/kit/`.

* **Shared Global Chrome (Main Site):**

  1. **Symbols Banner** (white bg, on `/` & `/about/` & `/kauai/`): `THE SYMBOLS THAT HOLD THE INTENTION` with `Awakening Aphrodite` and `Anahita` cards.

  2. **Shared Living Question Band** (warm stone bg): `A LIVING QUESTION AT THE HEART OF AWAKENING APHRODITE`.

  3. **Dark-Plum Pre-Footer:** 2-column split — Left: `Help this vision take root.` + Omprakash fiscal sponsorship note + `Donate through Omprakash` button; Right: `Stay connected.` + newsletter email input + `Join the newsletter` button + `Read on Substack` & `Anahita · Allison's clinical practice` links.

  4. **Warm-Cream Footer:** `Color mood` switcher pills (`Rose & plum`, `Forest & cream`, `Pearl & lavender`), social links (`Instagram`, `LinkedIn`), 14 internal links in two rows, 501(c)(3) Omprakash & concept-imagery disclaimer, and `© 2026 Awakening Aphrodite · info@awakeningaphrodite.org`.

## 3. Page-by-Page Breakdown (All 15 Pages)

### Page 1: Home (`/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/)

* **Sections (Top to Bottom):**

   1. **Symbols Banner (White bg, 2-col cards):**

      * Eyebrow: `THE SYMBOLS THAT HOLD THE INTENTION`

      * Intro: *"Held within this work as visual transmissions: an invitation to pause, feel, and meet the intention carried by each symbol."*

      * Card 1: `Awakening Aphrodite` — *"A global movement · A living field"*

      * Card 2: `Anahita` — *"Explore Sacred Neurophysiology"* (links externally to [`https://www.anahita.health/`](https://www.anahita.health/))

   2. **Hero (Warm cream bg, 2-col + full-width aerial sanctuary concept image):**

      * Eyebrow: `AWAKENING APHRODITE · A LIVING FIELD · A GLOBAL MOVEMENT`

      * Headline: `A global movement of embodied healing, sacred neurophysiology, erotic intelligence, and feminine-led transformation.`

      * Subheadline: *"Restoring the body, the nervous system, and the sacred back to the center of healing."*

      * Body: *"Awakening Aphrodite is a living field of healing, creativity, pleasure, belonging, and feminine-led transformation. Our proposed Kaua'i community is one place where this global vision could take root—including support through life's thresholds."*

      * CTAs: `Explore the Kaua'i pilot` (→ `/kauai/`), `Meet the movement` (→ `/about/`)

      * Image Caption: *"IMAGINING WHAT COMES NEXT · AI-created concept imagery. Not an existing sanctuary or approved site plan."*

   3. **The Heart of the Movement (Warm cream bg):**

      * Eyebrow: `THE HEART OF THE MOVEMENT`

      * Headline: `More of our energy available for life.`

      * Subheadline: *"What becomes possible when we have enough support to stop surviving—and begin creating?"*

   4. **Guiding Question (Dark plum bg):**

      * Eyebrow: `A GUIDING QUESTION · SOVEREIGNTY & BELONGING`

      * Headline: `How do we create communities in which the collective supports the sovereignty and flourishing of every individual, and each individual's flourishing enriches the collective?`

   5. **Many Ways to Arrive (Warm cream bg):**

      * Eyebrow: `MANY WAYS TO ARRIVE`

      * Headline: `Come to heal. To create. To live. To belong.`

      * CTA: `Supported threshold stays` (→ `/kauai/`)

   6. **A Place to Land (Dark plum bg):**

      * Eyebrow: `A PLACE TO LAND WHEN RESOURCES ARE SCARCE`

      * Headline: `You do not need your next chapter figured out.`

      * Callout: *"We are developing the funding, support, and agreements for sponsored stays. The community is not yet open."*

      * CTA: `Explore supported threshold stays` (→ `/kauai/`)

   7. **One Vision (Dark plum bg, 2-col with aerial silks pavilion concept photo):**

      * Eyebrow: `ONE VISION. A FIRST PLACE TO LEARN.`

      * Headline: `The world we imagine. The place we begin.`

      * CTA: `Discover the pilot` (→ `/kauai/`)

   8. **The Threads We Weave (Warm cream bg, 3-col numbered grid):**

      * Eyebrow: `THE THREADS WE WEAVE`

      * Headline: `Healing is part of living.`

      * Items: `01 Body & nervous system`, `02 Connection & belonging`, `03 Land & creation`

      * CTA: `Explore the work` (→ `/offerings/`)

   9. **Room for Aliveness (Dark plum bg):**

      * Eyebrow: `ROOM FOR ALIVENESS`

      * Headline: `Sensuality. Connection. Room to feel.`

      * CTAs: `Embodiment & consent` (→ `/eros/`), `The chakras` (→ `/chakras/`)

  10. **Regenerative by Intention (Warm cream bg):**

      * Eyebrow: `REGENERATIVE BY INTENTION`

      * Headline: `Help the land become more alive.`

      * CTA: `Explore care for the land` (→ `/kauai/`)

  11. **An Invitation (Warm cream bg, centered):**

      * Eyebrow: `AN INVITATION`

      * Headline: `There is room for what you bring.`

      * Body: `Help shape a future where care, creativity, and belonging are part of everyday life.`

      * CTAs: `Find your way in` (→ `/co-create/`), `Support the work` (→ Omprakash)

  12. **The Complete Foundational Vision (Pale sage-cream bg):**

      * Eyebrow: `THE COMPLETE FOUNDATIONAL VISION`

      * Headline: `Explore the wider vision.`

      * Subsections: `Awakening Aphrodite` (CTA: `Explore the Movement`), `A New Paradigm of Healing`, `Sacred Neurophysiology` (CTA: `Explore Sacred Neurophysiology`), `The Seven Chakras` (Root through Crown badges), `Future Sanctuaries` (CTA: `Explore Sanctuaries`), `Ways to Co-Create` (CTA: `Ways to Co-Create`), `Support Our Vision` (CTA: `Support Our Work`), `Stay Connected` (inline newsletter form: `Email Address` + `Join the Newsletter`), and closing quote: *"If something inside you softens, awakens, or remembers as you move through this space — welcome."*

  13. **Help Resource the Vision (Warm cream bg):**

      * Eyebrow: `HELP RESOURCE THE VISION`

      * Headline: `Bring shared resources into a field of care.`

      * Body: *"Help Awakening Aphrodite raise \$222,222 to purchase integrative medicine equipment and $22,222 to move it to Kaua‘i. Give toward either campaign through Omprakash."*

      * CTA: `Explore the equipment fund` (→ `/kit/`)

  14. **Shared Living Question Band, Dark-Plum Pre-Footer & Warm-Cream Footer.**

* **Forms / Widgets / External Links:** Inline newsletter form in Foundational Vision + Pre-Footer; external links to Anahita, Omprakash, Substack, Instagram, LinkedIn.

### Page 2: Our Vision (`/about/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/about/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/about/)

* **Sections (Top to Bottom):**

   1. **Symbols Banner (White bg, 2-col cards):** Same as Home.

   2. **Hero (Warm cream bg, 2-col + wide pavilion concept photo):**

      * Eyebrow: `OUR VISION`

      * Headline: `Healing. Belonging. *Aliveness.*`

      * Body: `Our vision is an inclusive living community where medicine, embodiment, erotic intelligence, creativity, belonging, and shared life can meet. It includes support through life transitions alongside care, learning, creation, and everyday community life.`

      * Image Caption: `AI-created concept · A shared life of care, food, creativity, and connection.`

   3. **A Living Ecosystem (Warm cream bg):**

      * Eyebrow: `A LIVING ECOSYSTEM`

      * Headline: `The whole of us belongs here.`

      * Body: `Awakening Aphrodite brings together clinical inquiry, somatic practices, emotional truth, erotic intelligence, spiritual exploration, and community care. Our intention is to make space for the complexity of being human. We use erotic intelligence to describe a relationship with life force, sensation, desire, creativity, and choice. Participation never requires sexual contact, touch, disclosure, or any particular belief.`

   4. **Guiding Question (Dark plum bg):**

      * Eyebrow: `A GUIDING QUESTION · SOVEREIGNTY & BELONGING`

      * Headline: `How do we create communities in which the collective supports the sovereignty and flourishing of every individual, and each individual's flourishing enriches the collective?`

      * Lead: `A field where being held creates more room to be yourself—and where your aliveness can nourish the life around you.`

      * Body: `We envision belonging that supports each person’s freedom to choose, rest, create, set boundaries, and follow what is theirs to bring. Shared care can make space for individual paths, while each person’s gifts, perspectives, and growth can enrich the community. Sacred reciprocity invites contribution through consent, relationship, and the different capacities people bring. Receiving support through a threshold need not depend on being ready to contribute immediately. The intention is for care, sovereignty, and mutual flourishing to grow together.`

   5. **Feminine-Led (Dark plum bg, horizontal rule above):**

      * Eyebrow: `FEMININE-LED, OPEN TO ALL`

      * Headline: `An intelligence of relationship.`

      * Body: `For us, the feminine describes qualities available to all people: intuition, receptivity, emotional awareness, creativity, and care. These qualities can coexist with clear structures, scientific inquiry, and accountability. We welcome all genders, sexual orientations, backgrounds, and forms of family.`

   6. **From Vision to Practice (Warm cream bg):**

      * Eyebrow: `FROM VISION TO PRACTICE`

      * Headline: `Start in one place. Learn together.`

      * Body: `The proposed Kaua'i pilot is the first physical expression of this wider vision. We hope to learn what supports belonging, accessible care, ecological resilience, and sustainable shared life before considering future places. Future communities would emerge through their own local relationships, culture, geography, and needs.`

      * CTA: `Our first proposed pilot` (→ `/kauai/`)

   7. **The Foundations (Warm cream bg, 2×2 grid):**

      * Eyebrow: `THE FOUNDATIONS`

      * Headline: `A more integrated way of caring.`

      * `Body & emotional truth`: `Make room for sensation, emotional experience, boundaries, pleasure, and the stories people carry.`

      * `Relationship & reciprocity`: `Explore community care and contribution models that honor both people seeking support and those offering it.`

      * `Land & stewardship`: `Explore commons-based stewardship, regenerative gardens, and ways to protect places of care over time.`

      * `Shared learning`: `Bring practitioners, researchers, creatives, and technologists into dialogue while allowing uncertainty and different perspectives.`

   8. **The Current Focus (Warm cream bg):**

      * Eyebrow: `THE CURRENT FOCUS`

      * Headline: `An inclusive community, with many ways to belong.`

      * Body: `Awakening Aphrodite brings medicine, embodiment, erotic intelligence, feminine intelligence, and community into relationship. The living community puts those values into practice through healing, creativity, relationship, pleasure, learning, and stewardship. Supported threshold stays are one expression of that broader vision. Sensuality, pleasure, intimacy, and creative life force have a place in this vision. People can explore these experiences at their own pace, with clear choices and the freedom to decline any practice.`

      * CTAs: `The chakras` (→ `/chakras/`), `Explore Embodiment & consent` (→ `/eros/`)

   9. **An Invitation (Warm cream bg, centered):**

      * Eyebrow: `AN INVITATION`

      * Headline: `There is room for what you bring.`

      * Body: `Help shape a future where care, creativity, and belonging are part of everyday life.`

      * CTAs: `Find your way in`, `Support the work`

  10. **The Complete Foundational Vision (Pale sage-cream bg):**

      * Eyebrow: `THE COMPLETE FOUNDATIONAL VISION`

      * Headline: `Explore the wider vision.`

      * Subsections: `About Awakening Aphrodite`, `A Living Ecosystem of Healing`, `Feminine Intelligence`, `The Body Remembers` (8 bullets: Nervous system regulation, Somatic awareness, Emotional processing, Regenerative medicine, Sacred neurophysiology, Erotic embodiment, Ritual and community, Connection with land and nature), `Future Sanctuaries` (link: `Explore Sanctuaries`), `Healing Through Community`, `A More Embodied Future` (3 bullets + link `Explore Sacred Neurophysiology`).

  11. **Shared Living Question Band (Warm stone bg):**

      * Eyebrow: `A LIVING QUESTION AT THE HEART OF AWAKENING APHRODITE`

      * Headline: `How can a healing community honor lineage, expertise, consent, boundaries, and accountability while recognizing the inherent dignity and sovereignty of every person?`

  12. **Shared Pre-Footer & Footer.**

### Page 3: Kauaʻi Pilot (`/kauai/`) — *Brand-New Sub-Site*

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kauai/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kauai/)

* **Header:** Dual-tier header — Dark plum utility bar (`← Awakening Aphrodite · Main website`, `The chakras`, `Embodiment & consent`, `Donate & newsletter`, `Anahita`) above warm-cream sub-header (`AWAKENING APHRODITE / THE KAUA'I COMMUNITY VISION` + anchor links `Vision`, `Community life`, `Thresholds`, `The spaces`, `Co-create`).

* **Sections (Top to Bottom):**

   1. **Full-Bleed Hero + Deep Forest Green Intro:**

      * Full-bleed sunset architectural concept rendering.

      * Eyebrow: `AWAKENING APHRODITE · KAUA'I`

      * Headline: `A place to land. A space to *become.*`

      * Body: `A community for living, healing, creating, and belonging—with a place to land through life's transitions.`

      * CTA: `Discover the vision ↓`

   2. **Shared Symbols Banner (White bg, 2-col cards).**

   3. **The Wider Community Vision (Pale sage-green bg):**

      * Eyebrow: `THE WIDER COMMUNITY VISION`

      * Headline: `Sacred waters. One living field.`

      * Media: Wide aerial concept illustration.

   4. **Held in Relationship (Warm cream bg, 2-col split):**

      * Eyebrow: `HELD IN RELATIONSHIP · FREE TO UNFOLD`

      * Headline: `More room for life.`

      * Subheadline: `What becomes possible when we have enough support to stop surviving—and begin creating?`

      * Body: `We are imagining a living field of care, connection, and possibility—a community held through our relationships with one another and the land. A place for healing, pleasure, creativity, and belonging, where people can visit, live for a season, and be supported as life unfolds.`

      * CTA: `Help bring this to life` (underlined link)

   5. **The Heart of Awakening Aphrodite (Warm cream bg, 2-col split):**

      * Eyebrow: `THE HEART OF AWAKENING APHRODITE`

      * Headline: `More of our energy available for life.`

      * Subheadline: `Human beings carry extraordinary creative potential. Too much of it is absorbed by survival, isolation, and the fear of what comes next.`

      * Body:

        * `Awakening Aphrodite brings medicine, embodiment, emotional truth, feminine intelligence, and community into conversation. Our intention is to create the conditions for healing, aliveness, and creative possibility—so people feel supported in reconnecting with themselves, one another, and the living world.`

        * `The Kaua‘i vision gives the wider Awakening Aphrodite vision a physical home: a place to live, heal, learn, create, love, play, and belong. Integrative treatments, embodied practices, retreats, creative collaboration, and everyday community life would exist alongside supported threshold stays. Receiving support and offering our gifts can become part of the same flow.`

   6. **The Living Field (Soft sage bg, 2-col split):**

      * Eyebrow: `THE LIVING FIELD`

      * Headline: `Held in relationship. Free to unfold.`

      * Subheadline: `We use “field” to describe the shared atmosphere we cultivate through presence, care, intention, and our relationship with the land.`

      * Body:

        * `It is something we participate in together: being welcomed, having room to breathe, sharing meals, receiving care, making music, and knowing there are people alongside us. The field is a guiding image for this vision.`

        * `Some people may come for a treatment, a gathering, or a retreat. Others may live here for a period of time. Some may arrive at a threshold; others may come to share their work, deepen a practice, or create. Each brings their own presence, experience, and possibility to the whole.`

   7. **Our Guiding Question · Sovereignty & Belonging (Deep forest green bg, single-col):**

      * Eyebrow: `OUR GUIDING QUESTION · SOVEREIGNTY & BELONGING`

      * Headline: `How do we create communities in which the collective supports the sovereignty and flourishing of every individual, and each individual's flourishing enriches the collective?`

      * Body:

        * `We imagine a community where shared care supports each person's freedom to choose, rest, heal, create, and bring their own gifts. Each person's flourishing can, in turn, enrich the collective through relationship, creativity, insight, and freely chosen contribution.`

        * `This question would shape how we develop agreements, steward resources, welcome differences, and hold people through thresholds. Receiving support need not depend on a person's immediate capacity to give back. Sacred reciprocity allows care and contribution to move in different ways, at different times.`

   8. **Belonging — Community Life (Soft sage bg, 2-col split):**

      * Eyebrow: `BELONGING`

      * Headline: `A place in the circle.`

      * Subheadline: `To be welcomed as you are. To have people to share a meal with. To feel that your presence matters.`

      * Body:

        * `We envision belonging woven through ordinary life: shared tables, morning movement, music, small acts of care, and space to be quiet together. There is room to join in and room to step back.`

        * `Belonging grows through attention, consistency, and relationships that can hold difference. We want to practice listening, clear agreements, and repair, while respecting privacy and each person's choices.`

   9. **A Wider Community · Many Ways to Belong (Warm cream bg, single-col):**

      * Eyebrow: `A WIDER COMMUNITY · MANY WAYS TO BELONG`

      * Headline: `Come for a season. Build a life. Share your gifts.`

      * Body:

        * `Some people may come for a treatment, a retreat, a gathering, or time to rest. Others may live here, make music, grow food, develop a project, deepen a practice, or help care for the place.`

        * `Supported threshold stays are an important part of this wider life: a landing place for people navigating change, including those with few or no financial resources. You do not need to be in transition to belong.`

        * `We imagine these threads supporting one another—a community where receiving care, contributing gifts, enjoying life, and finding what comes next can unfold together.`

  10. **Supported Threshold Stays (Warm cream bg, 2-col intro + 4-col step grid):**

      * Eyebrow: `SUPPORTED THRESHOLD STAYS`

      * Headline: `A landing place for the in-between.`

      * Body:

        * `There are seasons when the old life no longer fits and the next one has not yet taken form. A calling is changing. A relationship has ended. A business has closed. A creative vision is asking to be born. Resources may be stretched precisely when rest and support are needed most.`

        * `Within the wider community, we envision supported threshold stays: time to meet practical needs, receive care, rest, listen deeply, and explore what comes next. What if you didn't need your next chapter figured out before you could be supported? You would not need a polished proposal or the capacity to contribute immediately.`

        * **The intention is support that restores agency:** `a stable place to land, space for uncertainty, and a clear, supported path onward.`

      * 4-Column Grid:

        * `01 / LAND` — **Be received.** `Imagine a place to sleep, nourishing meals, an orientation, and a named person to help you settle. Start with what you need.`

        * `02 / REST` — **Make room.** `Time in nature, quiet, optional embodied practices, and room to feel without an expectation to perform transformation.`

        * `03 / EXPLORE` — **Follow the thread.** `Mentorship, conversation, creative tools, and space to develop a podcast, practice, project, or a different way of living.`

        * `04 / EMERGE` — **Take the next step.** `Revisit intentions, connect with collaborators, and make a practical transition plan together.`

      * Footnote: `We are developing the funding, stay lengths, support, and agreements for these stays. The community is not yet open.`

  11. **Sacred Reciprocity (Soft sage bg, 2-col split):**

      * Eyebrow: `SACRED RECIPROCITY`

      * Headline: `Many ways to give. Many ways to receive.`

      * Subheadline: `A person’s financial resources are one part of what they bring. Their humanity is never measured by their purchasing power.`

      * Body:

        * `Our aspiration is access across financial circumstances, identities, backgrounds, and abilities. We are exploring a blend of paid stays, sponsored places, grants, gifts, and mutually agreed exchanges so resources can circulate toward people who need them.`

        * `A practitioner might offer a limited number of appropriate sessions. A musician might share music. A gardener might tend food. A guest may need a period of receiving before they have capacity to contribute. These are possibilities to design together, with clear boundaries and fair agreements.`

        * `Contributions would be chosen collaboratively, with time limits and respect for rest. Care, intimacy, spiritual participation, and disclosure would never be conditions of belonging. Any clinical contribution would require its own professional arrangements.`

      * CTA: `Help design an equitable model` (underlined link)

  12. **Our Foundations (Warm cream bg, 3×2 numbered grid):**

      * Eyebrow: `OUR FOUNDATIONS`

      * Headline: `A culture we practice.`

      * Subheadline: `Beautiful buildings can hold a community. Daily choices make it a place of trust.`

      * `01` **Embodied wholeness:** `Make room for body, mind, emotion, spirit, and relationship. Bring scientific curiosity and lived experience into respectful conversation.`

      * `02` **Feminine intelligence & eros:** `Honor receptivity, intuition, pleasure, and the creative life force as possibilities for people of every gender. Participation and boundaries are always personal.`

      * `03` **Sovereignty & consent:** `Support choice, clear boundaries, and the right to decline any practice. Belonging does not require a shared belief system.`

      * `04` **Belonging across difference:** `Design toward inclusion across gender, sexuality, background, ability, and financial circumstances, with access needs part of planning from the start.`

      * `05` **Sacred reciprocity:** `Let resources, skills, attention, and care circulate through fair, transparent agreements that respect capacity.`

      * `06` **Integrity & stewardship:** `Stay curious and accountable. Care for the land, tell the truth about what is possible, and practice repair when things go wrong.`

  13. **The Physical Vision — The Spaces (Deep forest green bg, 3-panel triptych + 3×2 numbered grid):**

      * Eyebrow: `THE PHYSICAL VISION`

      * Headline: `A village woven into the landscape.`

      * Intro: `Shared spaces for connection. Quiet places for retreat. Gardens, pathways, and small homes linking the two. Sacred geometry as a design inspiration, with final forms shaped by the land.`

      * Triptych Caption: `CONCEPT STUDY · Rest, darkness, and water.` (1: earth-sheltered cabin; 2: outdoor stone shower & soaking pool; 3: wooden sauna & mud bath under bamboo pergola)

      * `01` **The central pyramid sanctuary:** `The gathering heart of the community: a central pyramid for meditation, ceremony, sound, workshops, and circles, with celestial alignment explored through site-specific design.`

      * `02` **Darkness sanctuary:** `Secluded, quiet cabins inspired by planted, earth-sheltered forms in Poland. A future program would include preparation, attentive support, and integration.`

      * `03` **Bathing gardens:** `Warm soaking pools, mud baths, sauna, steam, cold plunge, outdoor showers, and tubs. A landscape for pause and ritual; the water and heating systems remain to be designed.`

      * `04` **Embodied care:** `Dedicated treatment and consultation spaces for clinical and integrative medicine, nervous-system care, bodywork, and optional somatic practices. The vision includes individual treatments as well as longer periods of support, with qualified providers, clear scopes, and separate consent. Specific services will be confirmed as the clinical model develops.`

      * `05` **Movement & sensual arts:** `A dedicated pavilion for dance, embodied play, aerial arts, and consent-based education around pleasure and intimacy. Each offering would have clear boundaries and an invitation to opt in.`

      * `06` **Homes & guest spaces:** `Small residences and guest accommodation, with quiet areas and places to connect. Long-term living and temporary threshold stays would have distinct agreements.`

  14. **The Movement Sanctuary (Warm cream bg, full-width image):**

      * Eyebrow: `THE MOVEMENT SANCTUARY`

      * Headline: `Room to move. Room to belong.`

      * Body: `A shared sanctuary for dance, music, ceremony, embodied play, and consent-based suspension and aerial arts. A place to explore expression in your own way, with separate spaces for different practices.`

      * Image Caption: `AI-CREATED CONCEPT · Dance and suspension sanctuary.`

  15. **A Collaborative Model (Soft sage bg, 2-col split):**

      * Eyebrow: `A COLLABORATIVE MODEL`

      * Headline: `Bring the magic that is yours.`

      * Subheadline: `The community will be shaped by the people who come into relationship with it.`

      * Body:

        * `Practitioners, artists, clinicians, musicians, cooks, gardeners, teachers, researchers, and community builders can bring their own gifts, approaches, and ideas. There is room for offerings we have not yet imagined.`

        * `By “magic,” we mean the distinctive creativity, skill, care, and presence each person brings. We envision visiting collaborators, resident practitioners, shared projects, and opportunities to develop new work together.`

        * `Offerings would be developed through thoughtful conversation about fit, qualifications where relevant, consent, access, and fair reciprocity. The intention is a living collaboration that can keep evolving as people and needs change.`

  16. **The Creative Commons (Warm cream bg, 2-col header + full-width image + 3×2 numbered grid):**

      * Eyebrow: `THE CREATIVE COMMONS`

      * Headline: `Let the next thing come into being.`

      * Body:

        * `Imagine having an idea and a place to explore it. A room to record your first conversation. Instruments to make music together. A quiet desk to write. People who can share skills, offer feedback, and celebrate small beginnings.`

        * `Creativity belongs alongside rest, food, movement, and care. We envision a community where the conditions for making something are shared more generously.`

      * Image Caption: `CONCEPT STUDY · Shared dining, movement, music, recording, writing, and gardens.`

      * `01` **Music & recording:** `A shared studio to play, sing, record, and collaborate. A place to find your voice with others.`

      * `02` **Podcast & writing:** `A recording room, library, and writing space for conversations, stories, courses, research, and new work.`

      * `03` **Morning dance & belonging:** `Joyful morning movement, music, and gatherings that help connection become an ordinary part of life.`

      * `04` **Community kitchen:** `A welcoming shared table, nourishing meals, and opportunities to cook, gather, and celebrate together.`

      * `05` **Food garden & apothecary:** `Gardens for food, flowers, and medicinal plants, guided by local ecological knowledge and responsible cultivation.`

      * `06` **Nature & everyday life:** `Paths, shaded resting places, and shared outdoor spaces that invite people to slow down and reconnect with the world around them.`

  17. **Food as Medicine (Soft sage bg, 2-col split):**

      * Eyebrow: `FOOD AS MEDICINE`

      * Headline: `From living soil to a shared table.`

      * Subheadline: `Growing, preparing, and sharing nourishing food is a foundational part of the Awakening Aphrodite vision.`

      * Body:

        * `We imagine productive gardens and orchards woven into daily life: vegetables, fruit, herbs, and edible perennials growing near the kitchen. Compost returns nutrients to the soil. Seasonal harvests help shape the meals we make together.`

        * `The kitchen becomes a place of learning and belonging—where growers, cooks, and practitioners can share skills, explore food traditions respectfully, and support people in finding ways of eating that nourish them.`

        * `Food as medicine expresses our commitment to nourishment and care. Meals would respect individual needs, allergies, and preferences; food would complement appropriate healthcare without promises to cure illness.`

        * `Our aspiration is to grow as much as the land can responsibly sustain and build reciprocal relationships with local farmers for what we need beyond the gardens.`

  18. **The Community in View (Warm cream bg, 1 large + 5 thumbnail collage):**

      * Eyebrow: `THE COMMUNITY IN VIEW`

      * Headline: `Many spaces. One living field.`

      * Body: `A visual exploration of the gardens, shared table, sanctuary, studios, and places for rest that could bring this community to life.`

      * Caption: `AI-CREATED CONCEPT · Adapted from the earlier vision board. Proposed spaces, not an existing site.`

  19. **In Relationship with Kauaʻi (Soft sage bg, 2-col split):**

      * Eyebrow: `IN RELATIONSHIP WITH KAUA'I`

      * Headline: `Listen to the place. Build from there.`

      * Subheadline: `The North Shore, including the Kīlauea and Kauapea area, has inspired this vision. We are exploring the right place to bring it to life.`

      * Body:

        * `We intend to begin with relationships: Native Hawaiian cultural guidance, local residents, land stewards, and people already doing community work. A useful project must respond to local needs, water limits, housing pressures, and the ecology of the place.`

        * `Architecture would follow careful assessment of drainage, rainfall, wind, access, and the land itself. Earth-covered cabins are an inspiration from Within's darkness retreat in Poland; their suitability for Kaua‘i remains to be established.`

        * `Spring water and warm bathing are part of the vision. The eventual site will guide the water sources, heating systems, accessibility, and building design.`

  20. **Ocean Life Nearby (Warm cream bg, 2-col + 3-panel vertical triptych):**

      * Eyebrow: `OCEAN LIFE NEARBY`

      * Headline: `Move with the water.`

      * Subheadline: `Surfing, kite surfing, swimming, snorkeling, paddling, and simply spending time beside the ocean are part of the life we imagine around this community.`

      * Body:

        * `We hope for a setting where people can enjoy the water in different ways: a quiet swim when conditions allow, a surf lesson, time on a board, or a walk along the shore. Local instructors and guides could bring their knowledge into future activities.`

        * `Ocean activities would grow through relationships with local guides and instructors, with care for conditions, marine life, and coastal communities.`

      * Caption: `AI-CREATED CONCEPT · Kite surfing, snorkeling, and paddling.`

  21. **Regenerative Stewardship (Warm cream bg, 3-col grid):**

      * Eyebrow: `REGENERATIVE STEWARDSHIP`

      * Headline: `Give back to the place that holds us.`

      * Body: `Self-sufficiency is one part of the vision. We also want to help the land become healthier and more alive over time—through richer soil, thriving native habitat, greater biodiversity, and thoughtful care for water.`

      * `LIVING SOIL` — **Build fertility.** `Composting, mulching, ground cover, and appropriate growing practices could help rebuild soil health, reduce erosion, and nourish productive gardens.`

      * `NATIVE HABITAT` — **Make room for life.** `Work with local ecological and cultural expertise to restore suitable native plants, address invasive species, and support habitat and biodiversity.`

      * `WATER & LANDSCAPE` — **Care for the whole place.** `Assess drainage, erosion, runoff, and water use. Design gardens, paths, buildings, and infrastructure around the needs and limits of the site.`

      * Footnote: `We would learn from the land, choose actions with local expertise, and observe its health over time.`

  22. **A Self-Sustaining, Regenerative Community (Deep forest green bg, wide image + 3×2 grid):**

      * Eyebrow: `A SELF-SUSTAINING, REGENERATIVE COMMUNITY`

      * Headline: `Care for the systems that care for us.`

      * Subheadline: `Our vision is a community able to generate its own energy, steward its water, grow its food, and support one another through disruption.`

      * Body: `We aspire to full self-sufficiency. The path begins with careful design: understanding what the land can sustain, reducing demand, and building systems we can maintain together.`

      * Image Caption: `DESIGN VISION · Solar, wind, storage, and food growing. Final systems depend on site assessment.`

      * `ENERGY` — **Sun, wind & stored power:** `We envision solar and appropriately sited wind generation, battery storage, and an islandable power system that can keep essential services running during grid outages. Energy efficiency would guide buildings, equipment, and daily use.`

      * `WATER` — **Our own resilient supply:** `Spring water is part of the vision, if a viable, permitted source exists. We also want to explore rainwater capture, storage, treatment, water conservation, and appropriate reuse, with safe drinking water and drought planning at the center.`

      * `FOOD` — **Gardens that sustain us:** `Food gardens, orchards, perennial crops, seed saving, composting, and soil care would support the shared kitchen. Our aim is to grow as much of our food as the land can responsibly provide, alongside relationships with local growers.`

      * `CIRCULAR SYSTEMS` — **Keep resources in use:** `Design for repair, shared tools, durable materials, composting, and responsible wastewater systems. Plan for the skills, replacement parts, and ongoing care that infrastructure needs.`

      * `WEATHER RESILIENCE` — **Prepare together:** `Choose a site and design buildings with severe weather, flooding, drainage, and safe access in mind. Plan essential energy loads, water and food reserves, communications, and clear emergency procedures.`

      * `SHARED CAPACITY` — **Knowledge belongs here:** `Build practical skills in growing, maintenance, cooking, first aid, and mutual support. Resilience also lives in relationships with neighbors and the wider island community.`

      * Footnote: `The site will shape these systems. We want practical designs that respond to local conditions and that the community can care for over time.`

  23. **Kauaʻi as a First Living Prototype (Warm cream bg, 2-col split):**

      * Eyebrow: `KAUA'I AS A FIRST LIVING PROTOTYPE`

      * Headline: `One place. A wider possibility.`

      * Body: `We hope to learn here, share openly, and connect with others asking similar questions around the world. Shared tools, relationships, and practical knowledge can help good ideas travel.`

      * Left: **Join forces.** `If you are building a community, stewarding land, experimenting with reciprocity, or supporting people through life transitions, we would love to compare notes. We are interested in collaboration across places rather than recreating every structure alone.` CTA: `Connect our communities` (outlined)

      * Right: **Learn from existing experiments.** `Tamera, Portugal describes a gift economy and basic-needs support for community members. Schloss Tempelhof, Germany offers another example of intentional community and structured visiting.` (external links on both community names) — Footnote: `We are learning from these communities; they are not project partners.`

  24. **From Vision to a Viable Place (Deep forest green bg, 4-col grid):**

      * Eyebrow: `FROM VISION TO A VIABLE PLACE`

      * Headline: `Build the foundations first.`

      * `01` **Gather the team:** `Find an operational co-creator, local collaborators, and advisors who can turn intention into an accountable plan.`

      * `02` **Design the model:** `Develop governance, budgets, access funding, reciprocity agreements, and a realistic scope for a first pilot.`

      * `03` **Find the right home:** `Explore existing properties and land partnerships, assess feasibility, and secure resources before making commitments.`

      * `04` **Pilot and learn:** `Begin at a scale we can responsibly hold. Listen to participants and neighbors, review outcomes, and adapt.`

  25. **The People Holding the Vision (Warm cream bg, 2-col split + medallion):**

      * Eyebrow: `THE PEOPLE HOLDING THE VISION`

      * Headline: `Awakening Aphrodite.`

      * Body:

        * `Founded by Dr. Allison Mulcahy, a physician board-certified in Emergency Medicine and Integrative Medicine, Awakening Aphrodite connects embodied healing, community, and a wider vision for living well.`

        * `Allison, Roy, and Jen are shaping this next chapter together. We are inviting people with complementary skills to help steward its practical development.` *(Note: spelled "Jen" here vs. "Jenn LiButti" on `/team/`.)*

        * `Our work is grounded in integrity, humility, curiosity, care, and the possibility of more aliveness—within ourselves, in our relationships, and in the systems we create.`

  26. **An Invitation to Co-Create (Soft sage bg, 3-col grid + 2-col inquiry form):**

      * Eyebrow: `AN INVITATION TO CO-CREATE`

      * Headline: `Help make room for what comes next.`

      * Subheadline: `We are seeking people who can help this become operational, equitable, and real.`

      * 3-Col Grid: **An operational co-creator** / **Funding & land partners** / **Collaborators & communities** (verbatim descriptions captured above).

      * Interactive White Card Form (`Start a conversation.`): `YOUR NAME`, `EMAIL`, `HOW MIGHT YOU COLLABORATE?` (dropdown, default `Operational co-creator`), `A FEW WORDS` (textarea), `Send inquiry` (solid dark forest green button). Helper: `Form opens in your email client or records interest for the team.`

  27. **Questions as We Begin (Warm cream bg, 8-item FAQ accordion + 2 utility buttons):**

      * Eyebrow: `QUESTIONS AS WE BEGIN`

      * Headline: `A vision with honest edges.`

      * 8 Accordion Questions: (1) `Can I come stay now?`, (2) `Will this really be accessible to people without money?`, (3) `Is a threshold stay a work exchange?`, (4) `How will people be welcomed?`, (5) `Is this a medical or crisis-care facility?`, (6) `How will it be funded and governed?`, (7) `Will the community be fully self-sufficient?`, (8) `Are the images real?`

      * Utility Buttons: `Print / save the vision as PDF`, `Download all website copy ↓`

  28. **The Sacred Heart of the Kauaʻi Vision (Warm stone bg, 2×2 grid):**

      * Eyebrow: `THE SACRED HEART OF THE KAUA'I VISION`

      * Headline: `A central pyramid. Land, water, sky, and ceremony.`

      * Body: `We envision a central pyramid sanctuary as the gathering heart of the community—a place where sacred geometry, the rhythms of the heavens, and relationship with the living land shape a shared field of belonging.`

      * Grid: **The central pyramid**, **Celestial alignment**, **Sacred waters**, **Ceremonial spaces** + cultural/ecological footnote.

  29. **A Living Question at the Heart of Awakening Aphrodite (Warm stone bg):** Full 4-paragraph sovereignty, consent, and accountability statement.

  30. **Dark-Plum Pre-Footer & Kauaʻi-Specific Footer:**

      * Kauaʻi Footer (warm cream): `AWAKENING APHRODITE` / `Kaua‘i community vision · November 2026` | `Instagram`, `LinkedIn` | `Healing · Pleasure · Creativity · Movement · Learning · Belonging` / `Proposed community. Not yet open. All architectural images are conceptual.` | `Back to the beginning ↑`.

### Page 4: Embodiment & Consent (`/eros/`) — *Brand-New Page*

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/eros/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/eros/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + aerial silks pavilion concept photo):**

     * Eyebrow: `EMBODIMENT · CONNECTION · CHOICE`

     * Headline: `More room to *feel alive.*`

     * CTA: `Explore the community` (→ `/kauai/`)

  2. **What We Mean (Warm cream bg):**

     * Eyebrow: `WHAT WE MEAN`

     * Headline: `Sensuality, connection, and aliveness.`

  3. **The Whole Community (Dark plum bg):**

     * Eyebrow: `THE WHOLE COMMUNITY`

     * Headline: `You belong at your own pace.`

  4. **Proposed Experiences (Warm cream bg, 2×2 grid):**

     * Eyebrow: `PROPOSED EXPERIENCES`

     * Headline: `Room to explore, with clear invitations.`

     * Grid Cards: `Embodied sensuality`, `Desire & boundaries`, `Sexuality & relationship education`, `Creative & expressive arts`

  5. **What Participation Means (Dark plum bg):**

     * Eyebrow: `WHAT PARTICIPATION MEANS`

     * Headline: `An invitation is never an obligation.`

  6. **Professional Boundaries (Warm cream bg):**

     * Eyebrow: `PROFESSIONAL BOUNDARIES`

     * Headline: `Care without sexual obligation.`

  7. **Shared Living Question Band, Dark-Plum Pre-Footer & Warm-Cream Footer.**

### Page 5: The Chakras (`/chakras/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/chakras/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/chakras/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + 3-panel vertical triptych):**

     * Eyebrow: `THE SEVEN CHAKRAS`

     * Headline: `Rooted in the body. Room to *unfold.*`

  2. **Physical & Energetic Experience (Warm cream bg):**

     * Eyebrow: `PHYSICAL & ENERGETIC EXPERIENCE`

     * Headline: `Two ways of listening to the same person.`

     * CTA: `The nervous system as a meeting place` (→ `/sacred-neurophysiology/`)

  3. **Interactive 7-Chakra Accordion (Warm cream bg):**

     * `01 · Root` — Clinical Treatment: `Root + Caudal Epidural` (Ozonated 5% dextrose hydrodissection targeting sacral, lumbar, pudendal, and femoral nerves)

     * `02 · Sacral` — Clinical Treatment: `Sacral + Hypogastric Plexus & Sciatic`

     * `03 · Solar plexus` — Clinical Treatment: `Solar Plexus + Celiac Plexus`

     * `04 · Heart` — Clinical Treatment: `Heart + Stellate Ganglion`

     * `05 · Throat` — Clinical Treatment: `Throat + Cervical Plexus`

     * `06 · Third eye` — Clinical Treatment: `Third Eye + Occipital & Trigeminal`

     * `07 · Crown` — Clinical Treatment: `Crown + C1–C2 & Cranial Fascia` *(minor copy defect: missing space before `Care conversation:` in body text)*

  4. **Summary Table (Warm cream bg, dark-plum header):**

     * Eyebrow: `A FRAMEWORK FOR LIVED EXPERIENCE`

     * Headline: `Seven threads. One whole person.`

     * Columns: `CHAKRA` | `REFLECTIVE THEMES` | `BODY REGIONS IN OUR INTEGRATIVE MAP`

  5. **Embodiment & Clinical Care (Dark plum bg):**

     * Eyebrow: `EMBODIMENT & CLINICAL CARE`

     * Headline: `A map for reflection. Individual choices for care.`

     * CTAs: `Explore the clinical framework` (→ `/sacred-neurophysiology/`), `Embodiment & consent` (→ `/eros/`)

  6. **Shared Living Question Band, Dark-Plum Pre-Footer & Warm-Cream Footer.**

### Page 6: Sacred Neurophysiology (`/sacred-neurophysiology/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sacred-neurophysiology/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sacred-neurophysiology/)

* **Sections (Top to Bottom):**

   1. **Hero (Warm cream bg, 2-col):** `MEDICINE · SOMATIC EXPERIENCE · EROS · CONSCIOUSNESS` — `Where physiology meets lived experience.` — `Sacred Neurophysiology is Allison’s evolving integrative framework for exploring nervous-system care, embodiment, emotion, sexuality, and consciousness.` CTA: `Explore clinical consultations` (dark plum).

   2. **Heart of the Framework (Warm cream bg):** `THE HEART OF THE AWAKENING APHRODITE FRAMEWORK` — `Where science meets embodied aliveness.` — Lead: `Sacred Neurophysiology brings clinical precision into conversation with sensation, emotion, pleasure, intuition, and the spiritual dimensions of being human.` (3 paragraphs introducing the Awakening Aphrodite Codex, nervous system as sacred instrument, and inclusivity across all bodies).

   3. **The Nervous System as Portal (Dark plum bg):** `THE NERVOUS SYSTEM AS PORTAL` — `A living thread between biology and meaning.` (3 paragraphs bridging physiology and subtle/energetic experience).

   4. **Eros & Feminine Intelligence (Warm cream bg):** `EROS & FEMININE INTELLIGENCE` — `Making room for the pulse of life.` — Lead: `Eros, in the Codex, is life force: the capacity to feel, desire, create, connect, and experience pleasure.` (3 paragraphs affirming consent and separation between medical care and erotic/spiritual offerings).

   5. **The Codex's Chakra–Plexus Map (Dark plum bg, data table + CTA):**

      * Eyebrow: `THE CODEX’S CHAKRA–PLEXUS MAP` | Headline: `A vertical channel for embodied inquiry.`

      * Table (`CHAKRA` | `ANATOMICAL ASSOCIATION IN THE CODEX` | `THEME FOR INQUIRY`):

        * `Root` | Pelvic plexus and the base of the body | Earth · safety · grounding · belonging

        * `Sacral` | Hypogastric plexus and pelvic region | Water · pleasure · desire · creativity

        * `Solar plexus` | Celiac plexus and upper abdomen | Fire · power · agency · identity

        * `Heart` | Stellate ganglion within the framework’s heart association | Love · grief · receiving · connection

        * `Throat` | Cervical plexus and neck region | Air · voice · expression · truth

        * `Third eye` | Cranial fascia and nerve pathways | Vision · intuition · perception

        * `Crown` | Upper cervical fascial region | Ether · meaning · unity · consciousness

      * CTA: `Explore the seven chakras` (outlined white → `/chakras/`)

   6. **Clinical Pathways & Integration (Warm cream bg):** `CLINICAL PATHWAYS & INTEGRATION` — `Precision, presence, and room to integrate.` (ultrasound-guided autonomic work, stellate ganglion blocks, pelvic/sacral, upper cervical/occipital, IV therapies, ketamine-assisted care; clarifies these are framework subjects, not a standing menu).

   7. **The Individual Body & The Collective Field (Dark plum bg):** `THE INDIVIDUAL BODY & THE COLLECTIVE FIELD` — `Healing within a larger life.` CTA: `Explore the Kaua‘i community vision` (outlined white → `/kauai/`).

   8. **Medicine & Embodied Inquiry (Warm cream bg, 2-col w/ Dr. Allison Mulcahy portrait):** `MEDICINE & EMBODIED INQUIRY` — `Clinical care. A whole-person conversation.` CTA: `Explore Anahita` (dark plum → external Anahita).

   9. **A Thread Within the Wider Vision (Warm cream bg):** `A THREAD WITHIN THE WIDER VISION` — `Care for the body, within a life.`

  10. **Physical Sensation · Inner Experience (Warm cream bg):** `PHYSICAL SENSATION · INNER EXPERIENCE` — `The nervous system as a meeting place.`

  11. **Listening From Within (Dark plum bg):** `LISTENING FROM WITHIN` — `From sensation to relationship.` CTA: `Explore the seven chakras` (outlined white).

  12. **Embodiment & Aliveness (Dark plum bg, divider above):** `EMBODIMENT & ALIVENESS` — `Sensation, intimacy, and choice.` CTA: `Read Embodiment & consent` (outlined white → `/eros/`).

  13. **Interactive Chakra Accordion (Warm cream bg):** `SEVEN CHAKRAS · A RANGE OF PATHWAYS` — `What might care look like?` — 7 expandable chakra rows (`01 · Root` expanded by default with Clinical Treatment, Body region, Somatic & integrative ideas, Clinical discussion, and external link `About caudal epidural injections`; `02`–`07` collapsed). CTA: `Explore individual care through Anahita` (dark plum).

  14. **Clinical Pathways Named in the Framework (Soft blush bg):** `CLINICAL PATHWAYS NAMED IN THE FRAMEWORK` — `Treatments begin with assessment.`

      * 5 pathways with medical-disclaimer transparency and external reference links: (1) `Stellate ganglion block` + `VA patient information`; (2) `Ultrasound-guided nerve & fascial procedures`; (3) `Plexus & regional procedures`; (4) `Ketamine-based care` + `FDA information`; (5) `IV therapies & regenerative medicine` (notes FDA states no exosome products are FDA-approved) + `FDA consumer information`.

  15. **Chakras & The Vertical Channel (Dark plum bg):** `CHAKRAS & THE VERTICAL CHANNEL` — `An interpretive map alongside anatomy.` CTA: `Explore the chakra map` (outlined white).

  16. **Before, During, and Afterward (Warm cream bg):** `BEFORE, DURING, AND AFTERWARD` — `A relationship of informed choice.` CTA: `View Anahita appointment options` (dark plum).

  17. **The Complete Foundational Vision (Pale sage bg):** `THE COMPLETE FOUNDATIONAL VISION` — `Explore the wider vision.` / `Sacred Neurophysiology`.

  18. **Shared Living Question Band, Dark-Plum Pre-Footer & Warm-Cream Footer.**

### Page 7: Sanctuaries (`/sanctuaries/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sanctuaries/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/sanctuaries/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + full-width tropical sanctuary concept landscape):**

     * Eyebrow: `A FUTURE NETWORK` | Headline: `Rooted in place. Connected by care.`

     * Body: `We envision locally shaped sanctuaries where healing, community, creativity, and stewardship can unfold together.`

     * CTA: `Begin with Kauaʻi` (dark plum → `/kauai/`)

     * Caption: `AI-created concept · The proposed first community on Kaua‘i.`

  2. **The First Proposed Place (Warm cream bg):** `THE FIRST PROPOSED PLACE` — `Kaua‘i is where we begin.` (Clarifies no sanctuaries are currently open; future locations are long-term aspirations.)

  3. **Each Place Its Own (Dark plum bg):** `EACH PLACE ITS OWN` — `Shared values. Local relationships.`

  4. **An Invitation (Warm cream bg, centered):** `AN INVITATION` — `There is room for what you bring.` CTAs: `Find your way in`, `Support the work`.

  5. **The Complete Foundational Vision (Pale sage bg):** `Explore the wider vision.` / `Sanctuaries` — 6 sub-blocks: `The Vision` (*Living Communities for Healing & Transformation*), `Each Sanctuary is Unique` (*Born Through the Land*), `The Commons` (*Land as Sacred Stewardship*), `Future Residency & Community` (*Spaces to Rest, Learn & Reconnect*), `Transparency` (*Currently in Development*), `A Global Ecosystem` (*A Decentralized Future* — *"The vision is not replication. It is relationship."* + link `Ways to Co-Create`).

  6. **Shared Pre-Footer & Footer.**

### Page 8: Care & Offerings (`/offerings/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/offerings/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/offerings/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + 3-panel triptych):** `PATHWAYS INTO THE ECOSYSTEM` — `Begin where you *are.*`

  2. **Individual Care (Warm cream bg):** `INDIVIDUAL CARE` — `Connect with Allison through Anahita.` CTA: `View appointment options` (external Anahita link).

  3. **Available Ways to Connect (Dark plum bg):** `AVAILABLE WAYS TO CONNECT` — `Read. Reflect. Join the conversation.` CTAs: `Read on Substack`, `Connect with us` (→ `/connect/`).

  4. **In Development (Warm cream bg):** `IN DEVELOPMENT` — `Experiences we are imagining.` — `The Kaua‘i vision includes dance and movement, darkness retreats, bathing, creative residencies, music, community rituals, and embodied learning. Dates, facilitators, pricing, and bookings have not been announced for the proposed sanctuary.` CTA: `Explore the proposed spaces` (dark plum → `/kauai/`).

  5. **Explore the Deeper Work (Soft blush-cream bg):** `EXPLORE THE DEEPER WORK` — `Eros, embodiment, and clinical care.` — Clarifies adult, opt-in, fully clothed somatic/educational experiences with clear boundaries; medical procedures separate. CTAs: `Embodiment & consent` (dark plum → `/eros/`), `Clinical pathways` (outlined → `/sacred-neurophysiology/`).

  6. **An Invitation (Warm cream bg, centered):** `AN INVITATION` — `There is room for what you bring.` CTAs: `Find your way in`, `Support the work`.

  7. **The Complete Foundational Vision (Warm cream bg):** `A Living Ecosystem of Healing` — 4 subsections (`Elemental Journeys — Return to the Living Body` w/ link `Explore the Elemental Sanctuaries`; `Sacred Neurophysiology Intensives — Medicine for the Nervous System` w/ link `Learn About Sacred Neurophysiology`; `Community Gatherings — Shared Humanity`; `Future Trainings & Residencies — Learning, Living & Long-Term Transformation` w/ link `Explore The Institute`) + Closing Reflection (*"Healing is not always linear..."*).

  8. **Shared Pre-Footer & Footer.**

### Page 9: Institute (`/institute/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/institute/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/institute/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + wide pavilion/studio concept photo):** `EDUCATION & SHARED LEARNING · IN DEVELOPMENT` — `A place for curiosity to grow.` — `A proposed learning space at the intersection of clinical inquiry, somatic practice, consent, community care, and consciousness.` Caption: `AI-created concept · Places to learn, exchange ideas, and make new work.`

  2. **An Emerging Intention (Warm cream bg):** `AN EMERGING INTENTION` — `Learn from the work we do.` + Soft blush callout box with dark-plum left border: `Concept stage · No formal Institute trainings or certifications are currently being offered. Research partnerships and study programs have not been established.`

  3. **Possible Areas of Learning (Soft blush bg, 2×2 grid):** `POSSIBLE AREAS OF LEARNING` — `Skilled practice. Relational care.` — (1) `Clinical & somatic dialogue`, (2) `Consent & practitioner ethics`, (3) `Community & stewardship`, (4) `Research questions`.

  4. **An Invitation (Warm cream bg, centered):** `AN INVITATION` — `There is room for what you bring.` CTAs: `Find your way in`, `Support the work`.

  5. **Shared Pre-Footer & Footer.**

### Page 10: Our People (`/team/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/team/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/team/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col):** `THE PEOPLE BEHIND THE VISION` — `Different gifts. A shared invitation.` — `Awakening Aphrodite grows through collaboration between medicine, community care, creativity, and thoughtful systems.`

  2. **Founder Bio (Warm cream bg, 2-col w/ portrait photo left):**

     * Eyebrow: `FOUNDER · PHYSICIAN · VISION STEWARD` | Headline: `Dr. Allison Mulcahy`

     * Body: Double board-certified in Emergency Medicine and Integrative Medicine, 20+ years experience, Chemical Engineering degree from Cornell; explores whole-person healing, nervous-system care, somatic experience, sexuality, consciousness, and community.

  3. **Core Collaborators (Soft blush bg):**

     * Eyebrow: `CORE COLLABORATORS` | Headline: `Building across disciplines.`

     * **Roy Mor:** `A co-creator supporting digital infrastructure, systems, and the translation of the vision into online experiences.`

     * **Jenn LiButti:** `A Chinese and Functional Medicine Practitioner, Health Coach, and founder of Phases of Health, bringing a whole-systems perspective to the work.`

  4. **The Path to Awakening Aphrodite (Warm cream bg):** `THE PATH TO AWAKENING APHRODITE` — `Medicine, curiosity, and a wider vision.` (Academic emergency medicine, urban/rural care, founded Boost integrative/regenerative practice, explorations in embodiment/somatic work/consciousness.)

  5. **An Invitation (Warm cream/blush bg, centered):** `AN INVITATION` — `There is room for what you bring.` CTAs: `Find your way in`, `Support the work`.

  6. **Shared Pre-Footer & Footer.**

### Page 11: Co-create (`/co-create/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/co-create/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/co-create/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col + solar pavilion & garden concept photo):** `HELP SHAPE THE FIRST CHAPTER` — `Bring your gifts. Help it take root.` — `We are seeking the relationships, resources, and practical expertise to bring the Kaua‘i pilot into form.` Caption: `AI-created concept · Regenerative infrastructure and gardens.`

  2. **Where Contribution Can Begin (Warm cream bg, 3-col numbered grid):** `WHERE CONTRIBUTION CAN BEGIN` — `Many ways to build together.` — `01 Land & infrastructure`, `02 Care & community`, `03 Creation & resources`. CTA: `Introduce your contribution` (dark plum).

  3. **Support the Vision (Dark plum bg):** `SUPPORT THE VISION` — `Help make care and belonging more accessible.` (Omprakash 501(c)(3) fiscal sponsorship details.) CTA: `Donate through Omprakash` (outlined white).

  4. **Start a Conversation (Warm cream bg):** `START A CONVERSATION` — `A place for your questions, too.` CTA: `Email the team` (dark plum → `mailto:info@awakeningaphrodite.org`).

  5. **Shared Pre-Footer & Footer.**

### Page 12: Technology & AI (`/technology/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/technology/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/technology/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col):** `TECHNOLOGY IN SERVICE OF RELATIONSHIP` — `Build tools that support being human.` — `We are exploring how thoughtful digital systems can make information, collaboration, and access to care easier to navigate.`

  2. **An Area for Exploration (Warm cream bg):** `AN AREA FOR EXPLORATION` — `Less fragmentation. More connection.` (Clarifies AI-assisted mapping and health tools remain exploratory; no validated diagnostic AI or automated treatment service is offered.)

  3. **Our Intention (Dark plum bg):** `OUR INTENTION` — `Consent, privacy, and human judgment.` CTA: `Build with us` (outlined white).

  4. **Future Directions (Warm cream bg, 2×2 grid):** `FUTURE DIRECTIONS` — `Thoughtful systems for a living ecosystem.` — (1) `Reflection & education`, (2) `Coordination & access`, (3) `Local autonomy`, (4) `Data with care`.

  5. **An Invitation (Warm cream/blush bg, centered):** `AN INVITATION` — `There is room for what you bring.` CTAs: `Find your way in`, `Support the work`.

  6. **Shared Pre-Footer & Footer.**

### Page 13: Connect (`/connect/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/connect/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/connect/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col):** `STAY CLOSE TO THE UNFOLDING` — `A conversation starts *here.*` — `Receive writing, project developments, and invitations as Awakening Aphrodite takes shape.`

  2. **Letters from the Field (Warm cream bg, centered):** `LETTERS FROM THE FIELD` — `Stay connected.` — Newsletter form (`Your email address` + `Join the newsletter`) + `Read on Substack` button.

  3. **Reach the Team (Warm cream bg):** `REACH THE TEAM` — `Tell us what is calling you.` — `info@awakeningaphrodite.org` — `For proposals to work together, use our existing collaborator questionnaire.` CTA: `Collaborator questionnaire` (→ `/collaborate/`).

  4. **Follow Along (Warm cream bg, 2-col split):** `FOLLOW ALONG` — `Newsletter & writing.` — Left: intro copy; Right: duplicate newsletter form + `Read on Substack`, `Instagram`, `LinkedIn` links.

  5. **The Complete Foundational Vision (Warm cream bg):** `Connect with Awakening Aphrodite` — 6 subsections: `Ways to Engage` (Guest & Retreat, Practitioner & Collaborator, Land/Community/Sanctuary Support, Media/Speaking/Teaching), `Newsletter & Community Updates — Stay Connected` (3rd newsletter form on page), `Network — Prefer Substack?`, `General Inquiries — Reach Out` (`info@awakeningaphrodite.org`), `Supporting the Vision — Support Our Work` (`Donate via Omprakash`), `Response Time — A Relational Approach` + closing quote.

  6. **Pre-Footer & Footer:** Note that on `/connect/`, the dark-plum pre-footer replaces the inline email input with an underlined link `Go to newsletter signup`.

### Page 14: Equipment Fund (`/kit/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kit/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/kit/)

* **Sections (Top to Bottom):**

  1. **Hero (Warm cream bg, 2-col):** `RESOURCES IN SERVICE OF THE COLLECTIVE` — `Help equip a *field of care.*` — CTA: `Choose what your gift supports`. Caption: `Donations through Omprakash · Gifts of any size welcome`.

  2. **Founding Supporters (Warm cream bg, 2-col cards):** `AN INVITATION TO FOUNDING SUPPORTERS` — `Give the equipment a home within Awakening Aphrodite.`

     * Card 1: `EQUIPMENT OWNERSHIP` — `$222,222` — CTA: `Help purchase the equipment` (external Omprakash)

     * Card 2: `THE JOURNEY TO KAUA‘I` — `$22,222` — CTA: `Help move it to Kaua‘i` (external Omprakash)

     * Transparency Note: `Together, the two funding invitations total $244,444: $222,222 for purchase and $22,222 for relocation. These are fundraising goals, rather than a statement of funds already raised.`

  3. **Why This Matters (Dark plum bg):** `WHY THIS MATTERS` — `From individual resources to shared possibility.` CTA: `Explore the Kaua‘i vision` (→ `/kauai/`).

  4. **Equipment Summary & 17-Row Table (Warm cream bg, dark-plum header):** `SEE WHAT YOU ARE HELPING RESOURCE` — `The equipment summary.` — Button: `Read the equipment summary PDF`.

     * 17 items (`EQUIPMENT` | `QUANTITY` | `DETAILS`): Eufoton Lady Lift Laser (1), Quantum 5 Complete Ozonation System (1), Shiftwave Zero-Gravity Chair (1), Hermann Multi-Pass Ozone Machines (2), Nitronox Mixer with Demand Valve Assembly (1), AirClean Laminar Flow Hoods (2), Electric Exam Beds (4), Zero-Gravity / Shiatsu Massage Chairs (4), Emcyte PRP Machine and Kits (1), Zimmer Z-Wave Pro (1), Pulse PEMF X1 (1), LCD Screens (2), Sonos Speakers (5), Massage Tables with Headrests (2 entries), Centrifuges (3), Crash Cart (1), Miscellaneous Room Equipment (1 lot).

  5. **A Closer Look (Warm cream bg, 3-col white product cards):** `A CLOSER LOOK` — `Meet the equipment.` — Product cards with representative manufacturer photos & reference links for: Eufoton Lady Lift laser, Pulse PEMF X1, Shiftwave chair, Zimmer Z-Wave Pro, AirClean laminar flow hood.

  6. **Before You Give (Warm cream bg, 4 FAQs):** `BEFORE YOU GIVE` — `A clear next step.`

  7. **Sacred Reciprocity (Warm cream bg, centered):** `SACRED RECIPROCITY` — `Your generosity can help this vision take root.` CTAs: `Support equipment ownership`, `Support the move to Kaua‘i`, `info@awakeningaphrodite.org`.

  8. **Shared Pre-Footer & Footer.**

### Page 15: Collaborator Questionnaire (`/collaborate/`)

* **URL:** [`https://awakening-aphrodite-movement.smoothemu.chatgpt.site/collaborate/`](https://awakening-aphrodite-movement.smoothemu.chatgpt.site/collaborate/)

* **Header (Warm cream bg, single-col):**

  * Eyebrow: `Co-Creation Portal` | Headline: `Collaborator Questionnaire`

  * Intro: `Awakening Aphrodite is a global movement reimagining healing through feminine intelligence, ritual, regenerative medicine, and AI-powered care. We are cultivating non-capitalist, decentralized, accessible-to-all communities—online and in sanctuaries that embody remembrance, sacred reciprocity, and transformation. This form helps us understand your gifts, timing, and resonance so we can co-create a balanced, high-vibration field together.`

* **Interactive Form Sections (Not Submitted):**

  1. **Contact Information:** `Full Name`, `Phone Number (with country code)`, `Current Location (City, Country)`, `Email Address *` (required).

  2. **Alignment & Calling:** `Your Gifts *` (textarea, required), `Your Calling *` (textarea, required), `Where in the World` (text).

  3. **Commitment & Timing:** `Weekly/Monthly Commitment *` (radio: `1-3 hrs/week`, `4-8 hrs/week`, `10+ hrs/week`, `Project-based only`, `Other` + text), `Availability for Regular Meetings` (radio: `Yes, consistently`, `Sometimes`, `Not right now`), `Future Timing` (text, example `January 2026`).

  4. **Collaboration Pathways:** `How would you like to contribute?` (checkboxes: `Gift my time / energy in service`, `Future paid role`, `Seed donor (financial gift)`, `Seed investor (reciprocity-based)`, `Other` + text), `Preferred Communication` (checkboxes: `Email`, `WhatsApp`, `Telegram`, `Signal`, `Other` + text).

  5. **Astrological Insight (Optional):** `Birth Date (MM/DD/YYYY)`, `Birth Location (City, Country)`, `Birth Time (AM/PM + accuracy if known)`.

  6. **Team Dynamics:** `Strengths` (textarea), `Growth Edges` (textarea).

  7. **Current Collaboration Needs** (checkboxes): `Sacred branding & visual identity`, `Marketing & communications`, `Website design & tech infrastructure`, `Legal, operational & financial weaving`, `Physicians, ceremonialists & energy workers`, `Conscious masculine leadership & sacred protection`, `Other` + text.

  8. **Final Reflection:** `Is there anything else you'd like to share?` (textarea), required consent checkbox (`I consent to being contacted about collaboration. *`), PHI disclaimer (`Note: Please avoid sharing protected health information in this form.`), `Submit Questionnaire` button.

* **UI Defect Noted:** Static confirmation text (`Success! Thanks for reaching out. We've received your information.`) is currently visible on page load directly below the submit button; in production this must be hidden until submission or replaced by a redirect to `/success.html`.

## 4. Gap Analysis Against Current 15 Live Pages

### 4.1 Complete Page Mapping Table

| Current Live Page (`.html`) | Allison's Draft Equivalent | Status | Key Structural / Content Changes & Recommendations | 
| ----- | ----- | ----- | ----- | 
| `index` | `/` (Home) | **1:1 Match** | Major narrative upgrade around Kauaʻi pilot, Supported Threshold Stays, Sovereignty & Belonging, Equipment Fund CTA, and preserved Foundational Vision band at bottom. | 
| `about` | `/about/` (Our vision) | **1:1 Match** | Reframed around inclusive living community, erotic intelligence with clear consent boundaries, Feminine-led philosophy, and 4 Foundations + preserved Foundational Vision band. | 
| `sacred-neurophysiology` | `/sacred-neurophysiology/` | **1:1 Match** | Deeply expanded (17 sections): Awakening Aphrodite Codex, Chakra–Plexus Map table, 7-chakra accordion, 5 clinical pathways with explicit VA/FDA disclaimers, and Anahita links. | 
| `chakras` | `/chakras/` | **1:1 Match** | Upgraded with 3-panel hero triptych, interactive 7-chakra clinical/somatic accordion, and 3-column summary table. Fix minor spacing typo in `07 · Crown`. | 
| `sanctuaries` | `/sanctuaries/` | **1:1 Match** | Positions Kauaʻi as the first proposed pilot while preserving the full 6-part Foundational Vision of a decentralized global sanctuary network. | 
| `offerings` | `/offerings/` | **1:1 Match** | Clearly separates available pathways (Anahita clinical care, Substack, Connect) from in-development Kauaʻi experiences, plus Eros/clinical boundary notes and Foundational Vision. | 
| `institute` | `/institute/` | **1:1 Match** | Adds transparent `Concept stage` callout box and 4-card `Possible Areas of Learning` grid. | 
| `team` | `/team/` (Our people) | **1:1 Match** | Features Dr. Allison Mulcahy portrait & bio, Core Collaborators (Roy Mor, Jenn LiButti), and founder path. Reconcile `"Jen"` spelling on `/kauai/` to `"Jenn"`. | 
| `co-create` | `/co-create/` | **1:1 Match** | Streamlined around Kauaʻi pilot needs (3-column numbered grid), Omprakash 501(c)(3) donation band, and direct team email CTA. | 
| `collaborate` | `/collaborate/` | **1:1 Match** | Preserves existing multi-section questionnaire verbatim (linked from `/connect/`). Wire to Netlify Forms + hide visible static success message. | 
| `technology` | `/technology/` | **1:1 Match** | Adds clear ethical/privacy boundaries (no validated diagnostic AI offered; sensitive health data belongs in clinical systems) + 4 Future Directions cards. | 
| `connect` | `/connect/` | **1:1 Match** | Consolidates newsletter, Substack, `info@awakeningaphrodite.org`, Collaborator Questionnaire link, and social links. Deduplicate the 3 redundant newsletter forms during rebuild. | 
| `kit` | `/kit/` (Equipment fund) | **1:1 Match** | Elevates fundraising around `$222,222` purchase + `$22,222` Kauaʻi move (`$244,444` total), 17-row HTML table, PDF link, 5 visual product cards, and 4 FAQs. | 
| `elements` | *(Not present / inaccessible)* | **Missing** | **Decision Needed:** Not linked in nav or footer (though `/offerings/` references `Explore the Elemental Sanctuaries`). Recommend either **merging** elemental themes into `/sanctuaries/` & `/chakras/` (with a 301 redirect from `/elements.html`) or **keeping** as a styled sub-page if elemental copy is still core. | 
| `success` | *(Not present / inaccessible)* | **Missing** | **Keep & Restyle:** Essential for Netlify Forms (`action="/success.html"`). Rebuild `success.html` in the new Rose & Plum cream/serif design system so `/collaborate/` submissions land cleanly instead of showing static text below the button. | 
| *(None — brand new)* | `/kauai/` (Kauaʻi pilot) | **Brand-New Page** | Flagship 28-section sub-site with Forest & Cream theme, dual-tier header, Threshold Stays, Spaces, Creative Commons, Food as Medicine, Regenerative Systems, Co-Create inquiry form, and 8-item FAQ. | 
| *(None — brand new)* | `/eros/` (Embodiment & consent) | **Brand-New Page** | Dedicated page defining erotic intelligence, opt-in sensuality/boundaries, and strict separation from clinical care. Linked in main top nav and Kauaʻi utility bar. | 

### 4.2 Brand-New Global Sections Introduced in Allison's Draft

1. **Symbols Banner** (`THE SYMBOLS THAT HOLD THE INTENTION`): Appears at the top of `/`, `/about/`, and `/kauai/` linking Awakening Aphrodite and Anahita.

2. **Sovereignty & Belonging Guiding Question**: Recurring dark-plum (or dark-forest on `/kauai/`) anchor statement.

3. **The Complete Foundational Vision Band**: Pale-sage lower section preserving legacy copy from the original site on `/`, `/about/`, `/sanctuaries/`, `/sacred-neurophysiology/`, `/offerings/`, and `/connect/`. *(Consider making these collapsible accordions or trimming repetition during rebuild—especially on `/connect/`, where it creates a 3rd newsletter form.)*

4. **A Living Question at the Heart of Awakening Aphrodite**: Warm stone ethics/consent/accountability band above the pre-footer.

5. **Global Dark-Plum Pre-Footer** + **3-Theme `Color mood` Footer Switcher** (`Rose & plum`, `Forest & cream`, `Pearl & lavender`).

### 4.3 Recommended Placement for Existing Integrations

| Integration | Recommended Placement on New Layout | Implementation Notes for Static HTML Rebuild | 
| ----- | ----- | ----- | 
| **Netlify Collaborator Form (`collaborate.html`)** | `/collaborate/` (linked from `/connect/` "Collaborator questionnaire" CTA and `/co-create/` "Introduce your contribution" CTA); optionally also wire the lightweight 4-field form on `/kauai/#co-create`. | Preserve `name="collaborate" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/success.html"`. Remove the pre-rendered static `"Success! Thanks for reaching out..."` text on `/collaborate/`. For `/kauai/`, either wire a second Netlify form (`name="kauai-inquiry"`) or route to `/collaborate/`. | 
| **Mailchimp Newsletter Signup** | Global dark-plum pre-footer (`Stay connected.`), `/connect/` (`Letters from the Field`), and `/` (`Foundational Vision`). | Wire form `action` directly to the existing Mailchimp list POST URL (with `target="_blank"` matching Allison's helper copy: *"Signup opens with our newsletter provider to complete your subscription."*). Consolidate the 3 duplicate forms on `/connect/` down to 1 primary form + pre-footer jump link. | 
| **Omprakash Donation Link** (`https://www.omprakash.org/global/awakening-aphrodite`) | Top-nav `Donate` button (all main pages), global dark-plum pre-footer (`Donate through Omprakash`), `/co-create/` (`Support the Vision`), `/kit/` (both `$222,222` and `$22,222` campaign cards + bottom CTAs), `/connect/`, and all `Support the work` buttons. | Use `target="_blank" rel="noopener noreferrer"`. If Omprakash has separate campaign URLs for the `$222,222` purchase vs. `$22,222` relocation goals on `/kit/`, confirm and plug each exact campaign URL into its respective card. | 
| **Substack, Instagram & LinkedIn Links** | **Substack:** Global dark-plum pre-footer (`Read on Substack`), `/offerings/`, and `/connect/`. **Instagram & LinkedIn:** Global warm-cream footer (and `/kauai/` footer) + `/connect/` (`Follow Along`). | Keep all 3 social/publishing URLs centralized in a shared footer partial so updates propagate across all 16–17 static pages. | 
| **`info@awakeningaphrodite.org`** | Global footer (`© 2026 Awakening Aphrodite · info@awakeningaphrodite.org`), `/connect/` (`Reach the Team` & `General Inquiries`), `/co-create/` (`Email the team`), and `/kit/` (`Sacred Reciprocity`). | Use `mailto:info@awakeningaphrodite.org` links consistently. | 
| **`kit.html` Google Sheet Inventory** | `/kit/` inside Section 4 (`The equipment summary` table + CTA bar alongside `Read the equipment summary PDF`). | Keep the styled dark-plum-header HTML table as immediate static fallback/SEO content, and optionally hydrate rows dynamically from the published Google Sheet CSV/JSON endpoint (or add a `"View live inventory spreadsheet"` link next to the PDF button) so live updates don't require manual HTML edits. | 

## 5. Failed Loads, Inaccessible Paths & Unverified Items

To ensure nothing is missed before rebuilding:

1. **Inaccessible Paths (`PERMISSION_DENIED`):**

   * `/elements/` — Navigating directly returned `PERMISSION_DENIED` (`This website is inaccessible`); could not verify whether it is a 404 or restricted draft page.

   * `/success/` — Navigating directly returned `PERMISSION_DENIED` (`This website is inaccessible`); could not verify whether it exists on the ChatGPT draft host.

2. **No Broken Images Observed:** All rendered AI-concept landscapes, triptychs, circular medallion emblems, Dr. Allison Mulcahy's portrait, and `/kit/` product cards loaded visually across all 15 visited pages.

3. **Items Not Fully Expanded or Inspected (Due to Read-Only / Browser Step Limits):**

   * **Exact Computed CSS Hex Codes & Font-Family Declarations:** DevTools/CSS source inspection was unavailable; color hex values and Google Font pairings in Section 2 are visual estimates ready to be tuned in CSS variables.

   * **HTML `<title>` Tags:** Browser tab `<title>` strings were not visible in viewport renders; define clean SEO `<title>` tags per page during rebuild (e.g., `Our Vision — Awakening Aphrodite`).

   * **Footer `Color mood` Switcher:** Confirmed visually (`Rose & plum`, `Forest & cream`, `Pearl & lavender`), not clicked to inspect exact secondary theme palettes.

   * **Collapsed Accordion Content:**

     * `/sacred-neurophysiology/` Section 13: Items `02 · Sacral` through `07 · Crown` remained collapsed (though all 7 clinical pairings were fully verified on `/chakras/`), and Section 17 (`The Complete Foundational Vision`) was not scrolled to the bottom.

     * `/kauai/` Section 27 (`Questions as We Begin`): All 8 FAQ headings were captured, while their expanded answer bodies remained collapsed.

   * **Verbatim Body Paragraphs on Early-Pass Pages:** Full structure, headlines, CTAs, tables, and key copy were captured on `/`, `/kit/`, `/chakras/`, and `/eros/`, while some secondary body paragraphs on those 4 pages were condensed during the initial multi-page crawl pass.

   * **External `href` Destinations:** Per read-only constraints, external links were not clicked, so exact destination URLs for the VA/FDA clinical references on `/sacred-neurophysiology/`, the `Read the equipment summary PDF` and manufacturer links on `/kit/`, `Tamera` / `Schloss Tempelhof` on `/kauai/`, and the Substack/Instagram/LinkedIn handles should be copied directly from your existing repo or inspected from the draft's HTML source when building.