# Foundry71 Brand & Design Files

**Foundry71** - Software development company with a mission.

This repository contains all brand and design specifications for Foundry71.

---

## Files Overview

| File | Description |
|------|-------------|
| `FOUNDRY71-BRAND.md` | Complete brand specification document |
| `FOUNDRY71-FIGMA-GUIDE.md` | Guide for setting up design files in Figma |
| `design-tokens.json` | Design tokens in JSON format (for code) |
| `foundry71-tokens.css` | CSS custom properties (variables) |
| `tailwind.config.js` | Tailwind CSS configuration |

---

## Quick Start

### For Developers

1. **CSS Variables**  
   Import `foundry71-tokens.css` in your main CSS file:  
   ```css
   @import "./foundry71-tokens.css";
   ```

2. **Tailwind**  
   Copy `tailwind.config.js` to your project and configure:

3. **Design Tokens (JSON)**  
   Use `design-tokens.json` in your design system or with token transformation tools.

### For Designers

1. Read `FOUNDRY71-BRAND.md` for complete brand guidelines
2. Follow `FOUNDRY71-FIGMA-GUIDE.md` to set up Figma files
3. Create design files based on specifications

---

## Brand Summary

### Colors (Dark Theme)

| Color | Hex | Usage |
|-------|-----|-------|
| Soft Black | `#1a1a1a` | Main background |
| Dark Charcoal | `#262626` | Secondary background |
| Medium Gray | `#404040` | Borders, dividers |
| Teal | `#2dd4bf` | Primary accent, CTAs |
| Text Primary | `#f5f5f5` | Headings, main text |
| Text Secondary | `#a3a3a3` | Body text |

### Typography

**Font:** Inter (weights: 400, 500, 600, 700, 800)

| Element | Size | Weight |
|---------|------|--------|
| H1 Display | 64px | Extra Bold |
| H1 | 48px | Bold |
| H2 | 36px | Bold |
| H3 | 28px | Semibold |
| Body | 16px | Regular |
| Caption | 12px | Medium |

### Design Principles

1. **Square corners** (border-radius: 0px)
2. **Flat design** (no shadows)
3. **Dark mode only**
4. **No stock photos**
5. **Every pixel intentional**

---

## Design System Features

### Components
- Buttons (Primary, Secondary, sizes)
- Cards
- Inputs
- Navigation
- Icons (Lucide)

### Interactions
- Custom cursor
- Hover states (color change only, no lift)
- Scroll animations (fade in + reveal)
- Page transitions (minimal)
- Loading states (skeleton shimmer)

### Accessibility
- Contrast ratios (4.5:1 minimum)
- Focus states (2px teal outline)
- Keyboard navigation
- Reduced motion support

---

## Resources

### Fonts
- **Inter:** https://fonts.google.com/specimen/Inter
- **JetBrains Mono:** https://fonts.google.com/specimen/JetBrains+Mono

### Icons
- **Lucide:** https://lucide.dev (MIT license)

### Inspiration
- Linear: https://linear.app
- Stripe: https://stripe.com
- Apple: https://www.apple.com

---

## File Structure

```
foundry71-brand/
├── README.md
├── FOUNDRY71-BRAND.md          # Main brand specification
├── FOUNDRY71-FIGMA-GUIDE.md    # Figma setup guide
├── design-tokens.json          # Design tokens (JSON)
├── foundry71-tokens.css        # CSS custom properties
└── tailwind.config.js          # Tailwind CSS config
```

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 1.0.0 | January 2026 | Initial brand specification |

---

## Usage Guidelines

### Do's

- Use the exact colors from the palette
- Use Inter font family
- Apply square corners (0px border-radius)
- Use generous whitespace
- Be specific and clear in copy
- Show technical craft in design

### Don'ts

- Don't stretch or distort the logo
- Don't add shadows or gradients to UI elements
- Don't use stock photos
- Don't add unnecessary animations
- Don't use corporate buzzwords
- Don't create light mode variants

---

## License

All brand and design files are proprietary to Foundry71.

---

**Built with intention.**

**FOUNDRY71**
