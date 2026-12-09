---
name: Teubes Family Wines
description: A warm, editorial West Coast field ledger for a family-owned Vredendal winery.
colors:
  warm-sand: "#E8D9C1"
  deep-olive: "#262A05"
  pale-cream: "#EEEDC4"
  dark-burgundy: "#310101"
  text-olive: "#454832"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(4.8rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.77
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.2rem, 5.3vw, 5.7rem)"
    fontWeight: 400
    lineHeight: 0.91
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.9
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.12em"
rounded:
  square: "0px"
  circle: "50%"
spacing:
  tight: "0.5rem"
  body: "1rem"
  group: "2rem"
  wide: "3rem"
  section: "clamp(5.5rem, 10vw, 10rem)"
components:
  button-primary:
    backgroundColor: "{colors.dark-burgundy}"
    textColor: "{colors.pale-cream}"
    rounded: "{rounded.square}"
    padding: "0.85rem 1.15rem 0.85rem 1.35rem"
    height: "3.35rem"
  button-light:
    backgroundColor: "{colors.pale-cream}"
    textColor: "{colors.deep-olive}"
    rounded: "{rounded.square}"
    padding: "0.85rem 1.15rem 0.85rem 1.35rem"
    height: "3.35rem"
  navigation-link:
    textColor: "{colors.pale-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.65rem 0"
  wine-entry:
    backgroundColor: "transparent"
    textColor: "{colors.deep-olive}"
    rounded: "{rounded.square}"
    padding: "1.2rem 1rem 1.5rem"
  gallery-tile:
    backgroundColor: "{colors.deep-olive}"
    textColor: "{colors.pale-cream}"
    rounded: "{rounded.square}"
---

# Design System: Teubes Family Wines

## Overview

**Creative North Star: "West Coast Field Ledger"**

The site treats the estate as a place to discover, not a hospitality template to browse. Generous sand and cream fields, olive and burgundy ink, and locally supplied photography create a grounded editorial voice; the video-led opening keeps that voice immediate and cinematic.

Cormorant Garamond carries the expressive headlines while Manrope keeps practical details clear. Thin folio rules and section indices provide structure without enclosing the page in rounded cards. Motion is brief and restrained, and the reduced-motion preference removes the image reveal.

**Key Characteristics:**
- West Coast warmth, expressed through the supplied palette and estate imagery.
- Large editorial type, balanced against readable practical information.
- Hero folio links, quiet rules, and open asymmetric layouts without repeated section-number labels.

## Colors

The palette uses olive as the steady ink, burgundy as the restrained action accent, and warm paper tones as the main reading surfaces.

### Primary
- **Deep Olive:** Navigation, dark story and footer surfaces, and primary text.

### Secondary
- **Dark Burgundy:** Focused calls to action, contact links, and the accommodation field.

### Tertiary
- **Warm Sand:** Broad introductory and gallery surfaces.

### Neutral
- **Pale Cream:** Light reading surfaces, reverse text, and the hero action.
- **Text Olive:** Supporting body copy where full olive would feel too heavy.

### Named Rules
**The Four-Color Rule.** Keep the supplied colors in recognizable roles. Use burgundy as an accent, not as a second page-wide background.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif fallback)  
**Body Font:** Manrope (with Arial, sans-serif fallback)  
**Label Font:** Manrope

**Character:** Cormorant Garamond brings a lyrical, wine-led editorial character; Manrope keeps navigation, labels, and contact information precise. Both families are self-hosted.

### Hierarchy
- **Display** (400, `clamp(4.8rem, 8vw, 6rem)`, 0.77 line height): The two-line hero phrase, “Passion for perfection.”
- **Headline** (400, `clamp(3.2rem, 5.3vw, 5.7rem)`, 0.91 line height): Editorial section headings.
- **Title** (500, `clamp(1.3rem, 1.7vw, 1.8rem)`, 1.05 line height): Wine names and smaller editorial titles.
- **Body** (400, `0.95rem`, 1.9 line height): Introductory copy and descriptive text; keep measures near the existing 36rem maximum.
- **Label** (700, `0.7rem`, `0.12em` tracking, uppercase): Compact navigation, folio labels, and practical metadata.

### Named Rules
**The Two-Voice Rule.** Use Cormorant Garamond for editorial emphasis and Manrope for functional reading; do not introduce a third display face.

## Layout

The header can span up to 1600px; reading sections use a centered 1320px content field. Desktop compositions use asymmetric columns, a four-column wine grid, and an editorial gallery. At 1180px and 980px, columns and navigation simplify; at 680px, sections become single-column and the wine and gallery grids become two columns. Section padding steps down from a fluid desktop rhythm to 1.5rem gutters on small screens.

Keep the hero's wine, visit, and stay paths together. Use hairline rules to organize the product grid and navigation without repeated numbered labels on section headings.

The page and sticky navigation follow the same sequence: Home (hero and introduction), Our Story, Wine, Menu, Gallery, Accommodation, Contact.

Center “Rooted in the heart of the Western Cape.” near the hero's lower edge, above the estate links on mobile.

## Elevation & Depth

The system is predominantly flat. Scale and contrast come from typography, full-bleed photography, dark fields, and fine rules rather than floating cards. The scrolled header uses one restrained `0 1px 0 rgba(238, 237, 196, 0.16)` separator; the hero overlay exists to protect text over moving imagery.

### Named Rules
**The Flat Field Rule.** Keep sections and wine entries on the page plane; do not add card shadows to create artificial depth.

## Shapes

Buttons, image frames, and content blocks keep square corners. Thin full borders and shared grid lines define structure. The close control is the single circular control; image crops stay rectangular and editorial.

## Components

### Buttons
- **Shape:** Square corners; primary actions use a minimum 3.35rem height.
- **Primary:** Burgundy field with pale-cream uppercase text and generous horizontal padding.
- **Light:** Pale-cream field with olive text, used over the hero and dark sections.
- **Hover / Focus:** Color and border changes are restrained; keyboard focus uses a clear 2px outline with offset.

### Pointer
- Desktop fine-pointer devices use a clearly visible grapevine-leaf cursor in deep olive with a restrained trail. It responds to interactive targets, and remains disabled on mobile, touch input, and reduced-motion preferences.

### Cards / Containers
- **Corner Style:** Square.
- **Background:** Wine entries sit directly on the cream field.
- **Border:** Shared 1px grid rules, with no individual shadow.
- **Internal Padding:** About 0.8–1.5rem, adjusted to the responsive grid.

### Navigation
- A transparent, cream treatment of the supplied Teubes wordmark appears above a larger FAMILY WINES label in the header and footer. Desktop navigation begins transparent over the hero, then settles onto a dark-burgundy header with pale-cream links. The active item receives a fine underline.
- At tablet widths, replace the desktop links with a keyboard-operable menu. Keep the hero's Wine, Visit, and Stay folio links visible as direct paths.
- Use the same underline and focus language for text links.
- Footer social links use pale-cream Instagram and Facebook marks in square targets, with a restrained lift on hover.

### Gallery
- Use supplied photography in an asymmetric, square-edged grid. Captions sit over the lower image edge; each tile opens the keyboard-operable lightbox.

### Signature Component: Folio Index
- Give each major section one concise index. Keep it secondary to the heading and use it to reinforce the page's ledger rhythm.

## Do's and Don'ts

### Do:
- **Do** use the local estate imagery and self-hosted type before reaching for generic stock.
- **Do** preserve clear contrast over video and photographs with a restrained dark overlay.
- **Do** keep product grids, labels, and practical visit details legible at small widths.
- **Do** respect reduced motion and reserve the media reveal for a single editorial moment.

### Don't:
- **Don't** introduce rounded card systems, drop shadows, or decorative glass effects.
- **Don't** use gradients for text or as a substitute for imagery; the hero overlay is only for contrast.
- **Don't** add a third display typeface or bright colors outside the supplied palette.
