Vamkor Digital — WordPress Block Theme
=====================================

Overview
- A soothing, conversion-focused full site editing (FSE) theme for digital marketing websites.
- Curated color system, strong typographic hierarchy, enticing CTAs, and reusable block patterns.
- Built per modern WordPress standards using block templates, template parts, and theme.json.

Requirements
- WordPress 6.3+ (tested up to 6.6)
- PHP 7.4+

Install
1. Copy the `vamkor` folder into `wp-content/themes/`.
2. In wp‑admin → Appearance → Themes, activate “Vamkor Digital”.
3. (Optional) Set a static Front Page to fully use the front-page template.

Key Files
- `style.css`: Theme header (styles live in `theme.json`).
- `theme.json`: Global styles, color palette, typography, spacing, and block styles.
- `templates/`: Block templates (front-page, index, page, single, archive, search, 404).
- `parts/`: Template parts for header and footer.
- `patterns/`: Reusable patterns (hero, services, testimonials, pricing, CTA band, contact).
- `functions.php`: Theme supports and pattern category registration.

Design System
- Colors: Calm teal primary, soft sky gradients, off-white backgrounds, slate ink, and muted grays.
- Fonts: DM Sans (headings) and Inter (body). Loaded via `theme.json` using font-face declarations.
- Spacing & Radius: Soft corners, generous breathing room, pill buttons for friendly CTAs.

Suggested Pages
- Home (uses `front-page` hero and services patterns)
- Services (insert Services Grid pattern)
- Case Studies (use Query Loop or manual layout)
- Blog (index template)
- Contact (insert Contact – Simple Split pattern)

How to Customize
- Colors: Appearance → Editor → Styles → Colors. Palette is defined in `theme.json`.
- Fonts: Appearance → Editor → Styles → Typography. Swap or add fonts in `theme.json`.
- Header/Footer: Appearance → Editor → Template Parts.
- Patterns: Inserter → Patterns → Vamkor to place hero/CTA/pricing sections.

Notes
- Add a `screenshot.png` (1200x900) to improve appearance in the Themes screen.
- For forms, drop in your preferred form plugin’s block in place of the placeholder.
- Navigation in header uses Page List by default; replace with a custom menu if desired.

License
- GPLv2 or later.

