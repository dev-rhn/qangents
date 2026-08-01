# UI/UX Design Guideline: Developer SaaS Dashboard

This guideline is structured for direct input into AI UI development tools (e.g., Antigrafity, V0, Bolt) or for configuring design tokens in Tailwind CSS / CSS variables.

---

## 1. Visual Theme & Vibe

* **Aesthetic:** Clean, functional developer-tool SaaS dashboard with a minimalist light mode UI.
* **Vibe:** Technical, modern, crisp, and high-density with subtle developer-focused details (monospaced code blocks, badge tags, soft border containers).

---

## 2. Color Palette

### Core Palette
* **Primary / Accent:** `#FF4500` to `#FF5722` (Vibrant Coral/Orange) — Used for primary CTA buttons (`Upgrade`), active navigation states, callout backgrounds, badge fills, and chart accents.
* **Background Primary:** `#F8F9FA` or `#FAFAFA` (Off-white/Cool light gray canvas).
* **Background Secondary / Cards:** `#FFFFFF` (Pure white containers for contrast against the subtle gray canvas).
* **Dark Accent / Footer Bar:** `#18181B` or `#1F1F23` (Near-black / Dark Zinc background for the fixed bottom branding/footer bar).

### Neutral & Text Scale
* **Text Primary:** `#09090B` or `#111827` (High-contrast dark gray/black for headings and main body text).
* **Text Secondary:** `#71717A` or `#6B7280` (Medium gray for descriptions, subtext, and inactive nav items).
* **Borders / Dividers:** `#E4E4E7` or `#E5E7EB` (Thin 1px solid gray lines defining cards, sidebars, and grid cells).
* **Muted Highlights:** `#FFF1EC` or `#FFF5F2` (Very soft orange tint used for selected sidebar item background and pill badge fills).

---

## 3. Typography & Hierarchy

* **Font Family:** Clean sans-serif system UI font (e.g., *Inter*, *Plus Jakarta Sans*, or *SF Pro Text*).
* **Monospace Font:** Monospaced font for code snippets, API keys, tags, and status labels (e.g., *JetBrains Mono*, *Fira Code*, or *Geist Mono*).

### Hierarchy Breakdown
1. **Section Headers (H1/H2):** Bold (600–700 weight), `1.25rem` – `1.5rem` (`20px` – `24px`), tight line height, `Text Primary`.
2. **Card Titles / Subsection Headings:** Medium/Semi-bold (500–600 weight), `0.95rem` – `1.05rem` (`15px` – `17px`).
3. **Body Text / Subtitles:** Regular (400 weight), `0.85rem` – `0.9rem` (`13.5px` – `14px`), `Text Secondary`.
4. **Code / Monospace Snippets:** Regular/Medium (400–500 weight), `0.8rem` – `0.85rem` (`12.5px` – `13.5px`), custom code styling with soft dark or tint container boxes.

---

## 4. UI Components & Elements

* **Buttons & CTAs:**
  * **Primary CTA:** High-contrast solid bright orange background (`#FF4500`), white text, slightly rounded corners (`6px` – `8px`).
  * **Secondary / Outline:** White background with subtle 1px gray border, dark text, hover transition to soft gray background.
  * **Action Icons:** Subtle external link icons (`↗`) on card items aligned right in muted gray (`#A1A1AA`).
* **Cards & Containers:**
  * **Style:** Flat 1px solid border (`#E4E4E7`), `bg-white`, no strong drop shadows (uses borders for structure rather than heavy elevation).
  * **Corner Radius:** Subtle rounding across the interface (`rounded-md` / `6px` to `8px`).
* **Sidebar Navigation:**
  * Fixed left navigation column on light background with collapsible state.
  * Active menu items feature a soft tint background (`#FFF1EC`) with primary accent text (`#FF4500`).
* **Tags & Badges:**
  * Small inline pills for code stacks (e.g., `TypeScript`, `Python`, `Next.js`).
  * Light orange tinted background (`#FFF1EC`), primary color text (`#FF4500`), rounded (`4px` – `6px`), font-size `11px` – `12px` monospaced or sans-serif.

---

## 5. Layout & Spatial System

* **Grid & Density:** 
  * Compact, high-density dashboard grid layout optimized for developer tool analytics and integrations.
  * Uses 2-column and 3-column asymmetric grid layouts for analytics metrics, code examples, and integration matrices.
* **Spacing Scale:** Standard 4px/8px base spacing unit (`p-3`, `p-4`, `p-6` for internal card paddings; `gap-4` or `gap-6` for grid items).
* **Footer Anchor:** Persistent dark bar pinned at the very bottom providing strong visual grounding and context info.