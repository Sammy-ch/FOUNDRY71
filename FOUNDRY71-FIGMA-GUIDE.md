# Foundry71 Figma Design Guide

**Version:** 1.0  
**Date:** January 2026  
**Purpose:** Guide for setting up Foundry71 design files in Figma

---

## 1. Getting Started

### 1.1 Create New Design File

1. Open Figma
2. Create new design file: `Foundry71 - Design System v1.0`
3. Set up a 1440px × 900px canvas (or larger)

### 1.2 Set Up Team Library

1. Go to Assets → Team Library
2. Create new library: "Foundry71 Design System"
3. Publish all components to the library

---

## 2. Color Styles

### 2.1 Create Color Palette

Create the following color styles in Figma:

**Primary Colors - Dark Theme:**

| Style Name | Hex | RGB | Description |
|------------|-----|-----|-------------|
| Soft Black / BG Main | #1a1a1a | 26, 26, 26 | Main background |
| Dark Charcoal / BG Secondary | #262626 | 38, 38, 38 | Secondary background |
| Medium Gray / Border | #404040 | 64, 64, 64 | Borders, dividers |

**Accent Colors - Teal:**

| Style Name | Hex | RGB | Description |
|------------|-----|-----|-------------|
| Teal / Accent | #2dd4bf | 45, 212, 191 | Primary accent, CTAs, links |
| Teal Light / Accent Hover | #5eead4 | 94, 234, 212 | Hover states |
| Teal Dark / Accent Active | #0d9488 | 13, 148, 136 | Active states |
| Teal Muted / Accent Muted | #115e59 | 17, 94, 89 | Disabled states |

**Text Colors:**

| Style Name | Hex | RGB | Description |
|------------|-----|-----|-------------|
| Text Primary | #f5f5f5 | 245, 245, 245 | Headings, main text |
| Text Secondary | #a3a3a3 | 163, 163, 163 | Body text, captions |
| Text Muted | #737373 | 115, 115, 115 | Placeholders, disabled |

### 2.2 Color Palette Organization

Create a page called "0. Colors" and add:

1. **Color Swatches** - Square swatches (48×48px) of each color with text labels
2. **Color Usage Examples** - Show each color in context (buttons, cards, backgrounds)
3. **Color Combinations** - Show valid text-on-background combinations with contrast ratios

---

## 3. Typography

### 3.1 Install Fonts

**Primary Font:** Inter (Google Fonts or self-hosted)  
**Weights needed:** Regular (400), Medium (500), Semibold (600), Bold (700), Extra Bold (800)

**Download Inter:** https://fonts.google.com/specimen/Inter

### 3.2 Create Text Styles

Create the following text styles:

**Display:**

| Style Name | Font | Size | Weight | Line Height | Letter Spacing |
|------------|------|------|--------|-------------|----------------|
| Display / H1 | Inter | 64px | Extra Bold | 1.05 | -0.03em |
| Display / H2 | Inter | 56px | Extra Bold | 1.1 | -0.025em |

**Headings:**

| Style Name | Font | Size | Weight | Line Height | Letter Spacing |
|------------|------|------|--------|-------------|----------------|
| Heading / H1 | Inter | 48px | Bold | 1.1 | -0.02em |
| Heading / H2 | Inter | 36px | Bold | 1.2 | -0.02em |
| Heading / H3 | Inter | 28px | Semibold | 1.3 | -0.01em |
| Heading / H4 | Inter | 22px | Semibold | 1.4 | 0 |
| Heading / H5 | Inter | 18px | Medium | 1.4 | 0 |

**Body:**

| Style Name | Font | Size | Weight | Line Height | Letter Spacing |
|------------|------|------|--------|-------------|----------------|
| Body / Large | Inter | 18px | Regular | 1.6 | 0 |
| Body / Default | Inter | 16px | Regular | 1.6 | 0 |
| Body / Small | Inter | 14px | Regular | 1.5 | 0 |

**Utility:**

| Style Name | Font | Size | Weight | Line Height | Letter Spacing |
|------------|------|------|--------|-------------|----------------|
| Caption | Inter | 12px | Medium | 1.4 | 0.05em |
| Mono | JetBrains Mono | 14px | Regular | 1.6 | 0 |

### 3.3 Typography Page Setup

Create a page called "1. Typography" and add:

1. **Type Scale** - Show all text styles at once with labels
2. **Character Examples** - A-Z, 0-9, special characters for each weight
3. **Usage Examples** - Show each text style in context
4. **Do's and Don'ts** - Examples of correct and incorrect usage

---

## 4. Spacing System

### 4.1 Create Spacing Guide

Create a page called "2. Spacing" and add:

1. **Spacing Scale** - Show all spacing values (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px)
2. **Spacing in Context** - Show each spacing value used in cards, buttons, sections
3. **Layout Grid** - Show 8-column grid with 24px gutter and 48px margin (for 1440px width)

### 4.2 Grid Settings

**Layout Grid:**
- Columns: 8
- Gutter: 24px
- Margin: 48px
- Total width: 1440px

**Reference Lines:**
- Horizontal: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- Vertical: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

---

## 5. Components

### 5.1 Button Component

**Component Name:** `Button / Primary`  
**Variants:**
- Size: Small (36px), Medium (44px), Large (52px)
- State: Default, Hover, Active, Focus, Disabled
- Icon: None, Left Icon, Right Icon

**Button Properties:**
- Fill: Teal (#2dd4bf)
- Text: Soft Black (#1a1a1a)
- Border: None
- Border Radius: 0px
- Padding: 12px 24px (medium)
- Font: Inter Medium, 14px, 0.05em tracking

**Button Hover State:**
- Fill: Teal Light (#5eead4)

**Button Focus State:**
- Stroke: 2px Teal (#2dd4bf)
- Stroke Offset: 2px

**Secondary Button Variant:**
- Fill: Transparent
- Stroke: 1px Medium Gray (#404040)
- Text: Text Primary (#f5f5f5)

**Secondary Button Hover:**
- Fill: Medium Gray (#404040)
- Stroke: 1px Teal (#2dd4bf)

### 5.2 Button Component Setup

1. Create main component: `Button`
2. Create variants with component properties:
   - `variant`: Primary, Secondary
   - `size`: Small, Medium, Large
   - `state`: Default, Hover, Active, Focus, Disabled
   - `icon`: None, Left, Right

3. Create component sets for each variant combination

### 5.3 Card Component

**Component Name:** `Card`  
**Variants:**
- State: Default, Hover
- Content: Empty, With Image, With Icon

**Card Properties:**
- Fill: Dark Charcoal (#262626)
- Stroke: 1px Medium Gray (#404040)
- Border Radius: 0px
- Padding: 24px
- Shadow: None

**Card Hover State:**
- Stroke: 1px Teal (#2dd4bf)

### 5.4 Input Component

**Component Name:** `Input`  
**Variants:**
- State: Default, Focus, Error, Disabled
- Size: Default, Small

**Input Properties:**
- Fill: Dark Charcoal (#262626)
- Stroke: 1px Medium Gray (#404040)
- Border Radius: 0px
- Padding: 12px 16px
- Text: Text Primary (#f5f5f5)
- Placeholder: Text Muted (#737373)

**Input Focus State:**
- Stroke: 2px Teal (#2dd4bf)
- Stroke Offset: 0px

### 5.5 Navigation Component

**Component Name:** `Navigation / Desktop`  
**Properties:**
- Logo: Icon only, Wordmark
- Height: 72px

**Navigation Items:**
- Font: Inter Medium, 14px
- Color: Text Secondary (#a3a3a3)
- Hover Color: Text Primary (#f5f5f5)
- Active Color: Teal (#2dd4bf)

### 5.6 Icon Component

**Component Name:** `Icon / Lucide`  
**Variants:**
- Icon: All Lucide icons used
- Size: 16px, 20px, 24px, 32px
- State: Default, Hover

**Icon Properties:**
- Stroke Width: 1.5px
- Stroke Color: Text Secondary (#a3a3a3)
- Hover Color: Teal (#2dd4bf)

---

## 6. Logo Page

### 6.1 Logo Variations

Create a page called "3. Logo" and add:

1. **Primary Logo** - Wordmark "Foundry71" (large, labeled)
2. **Stacked Logo** - "FOUNDRY" above "71"
3. **Icon Only** - Abstract F71 monogram
4. **Favicon** - 32×32px icon
5. **Social Sizes** - Twitter/X, LinkedIn, GitHub sizes

### 6.2 Logo Clear Space

Show minimum clear space around logo using a visual guide

### 6.3 Logo Do's and Don'ts

Show examples of incorrect logo usage:
- Stretched/compressed
- Changed colors
- Added shadows/effects
- Rotated
- Used on busy backgrounds

---

## 7. Page Layouts

### 7.1 Homepage Layout

Create frames for:

1. **Hero Section** (1440×800px)
   - Background: Soft Black (#1a1a1a)
   - Content: "We craft what matters."
   - CTA: Primary and secondary buttons

2. **Mission Section** (1440×600px)
   - Large typography
   - Minimal content

3. **Services Section** (1440×900px)
   - 2×3 grid of service cards
   - Each card: Icon, Title, Description

4. **Process Section** (1440×700px)
   - Horizontal steps or vertical timeline
   - Clean, minimal

5. **Work Section** (1440×800px)
   - Featured projects
   - Large thumbnails

6. **CTA Section** (1440×600px)
   - Large typography
   - Contact form

7. **Footer** (1440×300px)
   - Simple, clean
   - Links and social icons

### 7.2 About Page Layout

1. **Hero** - Company mission
2. **Story** - How Foundry71 started
3. **Values** - Core principles
4. **Team** - Founder(s) photos and bios

### 7.3 Work/Portfolio Page Layout

1. **Hero** - "Our Work"
2. **Case Study Layout** - Standard case study format
   - Project overview
   - Challenge
   - Solution
   - Results
   - Images/screenshots

### 7.4 Contact Page Layout

1. **Hero** - "Let's build something"
2. **Form** - Name, Email, Project Type, Message
3. **Contact Info** - Email, location, social links

---

## 8. Design Principles Overlay

### 8.1 Create Principles Cards

Create cards explaining each principle:

1. **"Perfection is in the details"**  
   Every pixel intentional. Nothing random.

2. **"Silence where others add noise"**  
   Negative space is a feature, not a bug.

3. **"Craft over speed"**  
   We take the time others don't.

4. **"Technical excellence visible"**  
   Show the craft in the work.

### 8.2 Design Rules

Create a section showing:

| Rule | Example |
|------|---------|
| Square corners | Border radius: 0px everywhere |
| Flat design | No shadows, no gradients on UI |
| Minimal borders | Use sparingly, mostly for cards |
| Generous whitespace | Use spacing scale consistently |
| No stock photos | Custom or none |
| Dark mode only | No light mode toggle |

---

## 9. Accessibility Guidelines

### 9.1 Contrast Ratios

| Element | Foreground | Background | Ratio | Pass/Fail |
|---------|------------|------------|-------|-----------|
| Text Primary | #f5f5f5 | #1a1a1a | 12.6:1 | ✓ AAA |
| Text Primary | #f5f5f5 | #262626 | 9.8:1 | ✓ AAA |
| Text Secondary | #a3a3a3 | #1a1a1a | 4.8:1 | ✓ AA |
| Text Secondary | #a3a3a3 | #262626 | 3.7:1 | ✗ Fail |
| Text Muted | #737373 | #1a1a1a | 2.6:1 | ✗ Fail |
| Teal on Soft Black | #2dd4bf | #1a1a1a | 6.8:1 | ✓ AA |

### 9.2 Focus States

Show focus state examples:
- 2px Teal (#2dd4bf) outline
- 2px outline offset
- Visible on all interactive elements

### 9.3 Keyboard Navigation

Document keyboard navigation requirements:
- Tab order: logical, top to bottom
- Skip to content link
- Visible focus states
- No keyboard traps

---

## 10. File Organization

### 10.1 Page Structure

Organize your Figma file with these pages:

1. **0. Colors** - Color palette and usage
2. **1. Typography** - Type scale and usage
3. **2. Spacing** - Spacing system and grid
4. **3. Logo** - Logo variations and guidelines
5. **4. Components** - All components (buttons, cards, inputs, icons)
6. **5. Layouts / Home** - Homepage design
7. **6. Layouts / About** - About page design
8. **7. Layouts / Work** - Portfolio page design
9. **8. Layouts / Contact** - Contact page design
10. **9. Design Principles** - Brand principles and rules
11. **10. Accessibility** - Contrast ratios and guidelines

### 10.2 Frame Naming Convention

Use clear, descriptive names:

```
Home
├── Hero Section
├── Mission Section
├── Services Section
│   ├── Service Card 1
│   ├── Service Card 2
│   └── Service Card 3
├── Process Section
├── Work Section
│   ├── Project 1
│   └── Project 2
├── CTA Section
└── Footer
```

---

## 11. Exporting

### 11.1 Export Settings

**Logos:**
- Favicon: 32×32px, PNG, 2x scale
- Icon: 64×64px, PNG, 2x scale
- Wordmark: Vector (SVG)

**Icons:**
- Format: SVG (vector)
- Size: 24×24px
- Stroke width: 1.5px

**Screenshots:**
- Format: PNG
- Scale: 2x
- Quality: 100%

### 11.2 Export Checklist

Before exporting:

- [ ] All colors use style references
- [ ] All text uses text styles
- [ ] All components are properly named
- [ ] No missing or broken assets
- [ ] Layout grids are visible where needed
- [ ] Accessibility guidelines are followed

---

## 12. Handoff to Development

### 12.1 Information for Developers

Provide developers with:

1. **Design Tokens File** - `design-tokens.json`
2. **Color Palette** - All hex codes with names
3. **Typography** - All font sizes, weights, line heights
4. **Spacing System** - All spacing values
5. **Component Specs** - All dimensions, padding, states
6. **Icons** - Lucide icon library link
7. **Animations** - Animation specifications

### 12.2 Code-Friendly Specifications

For each component, provide:

```css
/* Button - Primary */
.btn-primary {
  background-color: #2dd4bf;
  color: #1a1a1a;
  border: none;
  border-radius: 0px;
  padding: 12px 24px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: #5eead4;
}

.btn-primary:focus {
  outline: 2px solid #2dd4bf;
  outline-offset: 2px;
}
```

---

## 13. Resources

### 13.1 Font

**Inter** - https://fonts.google.com/specimen/Inter  
License: SIL Open Font License (OFL)

### 13.2 Icons

**Lucide** - https://lucide.dev  
License: MIT

### 13.3 Color Tools

- Contrast Checker: https://webaim.org/resources/contrastchecker
- Color Picker: https://color.adobe.com

### 13.4 Inspiration

- Linear: https://linear.app
- Stripe: https://stripe.com
- Apple: https://www.apple.com
- Mission44: https://mission44.org

---

## 14. Checklist

### 14.1 Design File Setup

- [ ] Create new design file
- [ ] Set up team library
- [ ] Add all color styles
- [ ] Add all text styles
- [ ] Create spacing guide
- [ ] Build button components
- [ ] Build card components
- [ ] Build input components
- [ ] Build icon components
- [ ] Design homepage layout
- [ ] Design about page layout
- [ ] Design work page layout
- [ ] Design contact page layout
- [ ] Add design principles section
- [ ] Add accessibility guidelines
- [ ] Document export settings
- [ ] Prepare handoff for developers

### 14.2 Quality Check

- [ ] All colors are defined as styles
- [ ] All text uses text styles
- [ ] Components are named consistently
- [ ] Layouts follow spacing system
- [ ] No hard-coded values in components
- [ ] Hover/focus states are defined
- [ ] Accessibility requirements are met
- [ ] Brand guidelines are followed
- [ ] File is organized and documented
- [ ] Ready for team library publication

---

**Built with intention.**

**FOUNDRY71**
