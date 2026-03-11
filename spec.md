# Noir Brewing House — Indian Version

## Current State
A dark, moody cafe website with a Western menu (USD prices), espresso-focused items, generic events, and downtown/generic location copy.

## Requested Changes (Diff)

### Add
- Dedicated "Chai" tab in the menu with 6 Indian chai variants
- Indian snack/bites items: Masala Toast, Samosa, Vada Pav, Kachori, etc.
- Indian-style events: Ghazal Night, Adrak Chai & Poetry, Sufi Evening
- INR currency throughout (₹ symbol, reasonable Indian cafe pricing)

### Modify
- All USD prices converted to INR (e.g. espresso ₹80-120, chai ₹60-90, bites ₹80-180)
- Teas tab renamed to "Chai & Teas" with Indian chai items at top
- Menu tab "Teas & More" → "Chai & More" with a dedicated Chai sub-tab
- About section localized: mention Indian city context
- Events updated to include Indian cultural events
- Hero tagline stays the same but hero sub-copy indianized

### Remove
- Nothing removed, only replaced/updated

## Implementation Plan
1. Update MENU_ITEMS: add chai tab with Masala Chai, Cutting Chai, Irani Chai, Adrak Chai, Elaichi Chai, Kashmiri Kahwa; update teas section; update bites with Indian snacks; convert all prices to INR
2. Add "chai" key to MENU_ITEMS and add new tab trigger/content in MenuSection
3. Update EVENTS array with Indian cultural events (Ghazal Night, Sufi Evening, Adrak Poetry)
4. Update About section copy to reference Indian setting
5. Ensure all price displays use ₹ symbol
