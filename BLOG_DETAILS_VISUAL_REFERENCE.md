# Blog Details Page - Visual Reference

## Page Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  ← Back to Blog (button at top)                    │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│                  ROUNDED CARD                      │
│                 (white, shadow)                    │
│                                                     │
│  ┌───────────────────────────────────────────────┐ │
│  │                                               │ │
│  │  [Category Badge - Orange]                    │ │
│  │                                               │ │
│  │  Your Blog Post Title                         │ │
│  │  (Large, bold, responsive)                    │ │
│  │                                               │ │
│  │  👤 Author Name  │  📅 May 15, 2024          │ │
│  │                                               │ │
│  ├───────────────────────────────────────────────┤ │
│  │                                               │ │
│  │        [FEATURED IMAGE - FULL WIDTH]          │ │
│  │             (16:9 on desktop)                 │ │
│  │             (1:1 on mobile)                   │ │
│  │                                               │ │
│  ├───────────────────────────────────────────────┤ │
│  │                                               │ │
│  │  Article Content Here                         │ │
│  │                                               │ │
│  │  ### Heading 2                                │ │
│  │  Paragraph text with proper line height       │ │
│  │  and readable font size.                      │ │
│  │                                               │ │
│  │  ### Heading 3                                │ │
│  │  More content...                              │ │
│  │                                               │ │
│  │  • List item 1                                │ │
│  │  • List item 2                                │ │
│  │  • List item 3                                │ │
│  │                                               │ │
│  ├───────────────────────────────────────────────┤ │
│  │                                               │ │
│  │  Tags                                         │ │
│  │  ┌─────────┐  ┌──────────┐  ┌─────────────┐ │ │
│  │  │ Bootstrap│  │   CSS    │  │ Development │ │ │
│  │  └─────────┘  └──────────┘  └─────────────┘ │ │
│  │                                               │ │
│  ├───────────────────────────────────────────────┤ │
│  │                                               │ │
│  │  ◄ Previous    2 of 6    Next ►              │ │
│  │ (circular      counter   (circular           │ │
│  │  buttons)                buttons)            │ │
│  │                                               │ │
│  └───────────────────────────────────────────────┘ │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Color Palette

### Primary Colors
```
Orange (Accent)     #F97316  ██████  Used for badges, links, hover
Dark Gray (Text)    #111827  ██████  Headings, main text
Light Gray (Bg)     #F9FAFB  ██████  Page background

Medium Gray         #4B5563  ██████  Secondary text
Light Border        #E5E7EB  ██████  Dividers, borders
White (Card)        #FFFFFF  ██████  Content container
```

### Gradient Background
```
gray-50 → white → gray-100
(Light, subtle, professional)
```

---

## Typography System

### Heading Sizes
```
Title (Blog Post)
  Desktop: 56px (5xl)   | Mobile: 48px (4xl)
  Weight:  700 (bold)   | Line-height: 1.2

Heading 2 (h2)
  Size:    30px         | Weight: 700
  Color:   #111827      | Margin-top: 2rem

Heading 3 (h3)
  Size:    22px         | Weight: 600
  Color:   #1F2937      | Margin-top: 1.5rem

Body Text
  Size:    17px         | Weight: 400
  Color:   #374151      | Line-height: 1.75

Meta (Author, Date)
  Size:    14-16px      | Weight: 500
  Color:   #4B5563
```

---

## Component States

### Success State (Post Found)
```
✅ Header with title, badge, author, date
✅ Featured image displayed
✅ Full article content
✅ Tags visible
✅ Navigation buttons active
```

### Error State (Post Not Found)
```
❌ Large "Blog Not Found" heading
❌ Error message explanation
❌ "Back to Blog" button (orange)
❌ Same design language as success
❌ Centered on page
```

### Loading State (Image Loading)
```
⏳ Content visible
⏳ Image placeholder (skeleton)
⏳ Smooth fade when image loads
⏳ No layout shift
```

---

## Responsive Breakpoints

### Mobile (< 768px)
```
┌────────────────────┐
│ ← Back to Blog    │  (Text hidden)
│                  │
│ [badge]          │
│ Smaller Title    │
│ 👤 A.S. 📅 Date  │  (Compact)
│                  │
│  [Image 1:1]     │  (Square ratio)
│                  │
│ Article content  │
│ (single column)  │
│                  │
│ ◄ 1 of 6 ►       │  (Buttons smaller)
│                  │
└────────────────────┘
```

### Tablet (768px - 1024px)
```
┌──────────────────────────────┐
│ ← Back to Blog               │  (Text visible)
│                              │
│ [badge]                      │
│ Medium Title                 │
│ 👤 Author Name 📅 May 15     │
│                              │
│   [Image 16:9]               │
│                              │
│ Article content              │
│ (readable columns)           │
│                              │
│ ◄ Previous  2 of 6  Next ►   │
│                              │
└──────────────────────────────┘
```

### Desktop (> 1024px)
```
┌────────────────────────────────────────────┐
│ ← Back to Blog                             │
│                                            │
│ ╔════════════════════════════════════════╗ │
│ ║ [badge]                                ║ │
│ ║ Large, Bold Title                      ║ │
│ ║ 👤 Author Name  │  📅 May 15, 2024    ║ │
│ ║ ────────────────────────────────────── ║ │
│ ║    [Full-width featured image]         ║ │
│ ║         (16:9 aspect ratio)            ║ │
│ ║ ────────────────────────────────────── ║ │
│ ║                                        ║ │
│ ║ Article content with proper spacing   ║ │
│ ║ and comfortable reading width          ║ │
│ ║                                        ║ │
│ ║ ### Heading 3                          ║ │
│ ║ Paragraph content...                   ║ │
│ ║                                        ║ │
│ ║ ────────────────────────────────────── ║ │
│ ║                                        ║ │
│ ║ [Tag] [Tag] [Tag] [Tag]                ║ │
│ ║                                        ║ │
│ ║ ────────────────────────────────────── ║ │
│ ║                                        ║ │
│ ║ ◄ Previous  2 of 6  Next ►            ║ │
│ ║                                        ║ │
│ ╚════════════════════════════════════════╝ │
│                                            │
└────────────────────────────────────────────┘
```

---

## Interactive Elements

### Category Badge
```
┌──────────────────┐
│ Development      │  ← Orange background
│ (small text)     │  ← Rounded pill shape
└──────────────────┘

Hover: No change (static)
```

### Author Avatar
```
┌──┐
│A │  ← Orange gradient background
│S │  ← White text (initials)
└──┘  ← Circular shape
```

### Navigation Buttons
```
Normal:
┌─────────┐
│    ◄    │  ← Gray border, gray icon
└─────────┘

Hover:
┌─────────┐
│    ◄    │  ← Orange border, orange icon
└─────────┘  ← Light orange background

Active:
Icon translates left/right slightly
```

### Tag Pills
```
Normal:
┌─────────────┐
│  Bootstrap  │  ← Gray border, gray text
└─────────────┘

Hover:
┌─────────────┐
│  Bootstrap  │  ← Orange border, orange text
└─────────────┘  ← Light orange background
```

### Buttons
```
"Back to Blog" Button:
Normal:  Gray text, gray arrow
Hover:   Orange text, arrow animates left
```

---

## Animation Timeline

### Page Load Animation
```
Time:    0ms → 100ms → 200ms → 400ms → 600ms
Opacity: 0% → 40%    → 80%    → 95%   → 100%
Y-pos:   20px→12px   → 8px    → 2px   → 0px

Effect: Card slides up and fades in smoothly
Easing: ease-out (fast start, slow end)
```

### Image Load Animation
```
Time:    Image loading → Loaded
Opacity: 0%            → 100%
Duration: 400ms
Easing: ease-in-out
Effect: Smooth fade-in without jump
```

### Button Hover Animation
```
Transition:  300ms
Properties:  border-color, background-color, transform
Effects:
  - Border: gray → orange
  - Background: transparent → light-orange
  - Icon: slides left/right by 4px
```

### Tag Hover Animation
```
Transition:  300ms
Properties:  border-color, color, background-color
Effects:
  - Border: gray → orange
  - Text: gray → orange
  - Background: transparent → light-orange
```

---

## Spacing & Sizing

### Container Widths
```
Mobile:    100% width
Tablet:    calc(100% - 2rem)
Desktop:   max-width: 56rem (4xl)
```

### Padding (Card Content)
```
Mobile:    2rem (32px)
Tablet:    2.5rem (40px)
Desktop:   3rem (48px)
```

### Section Gaps
```
Between sections: 1.5rem - 2rem
Between paragraphs: 1.5rem
Between headings and content: 1rem
```

### Button Sizes
```
Navigation buttons: 48px × 48px (w × h)
Icons: 20-24px
Spacing inside: centered
Border: 2px (medium)
Border-radius: 9999px (fully rounded)
```

### Image Aspect Ratios
```
Mobile:    1:1 (square)
Desktop:   16:9 (widescreen)
Max-height: full container width
```

---

## Shadows & Borders

### Card Shadow
```
Normal:  shadow-xl
         (0 20px 25px -5px rgba(0,0,0,0.1))

Hover:   shadow-2xl
         (0 25px 50px -12px rgba(0,0,0,0.25))

Transition: 300ms smooth
```

### Border Lines
```
Main dividers:     #E5E7EB (light gray)
Thickness:         1px
Between sections:  top and bottom borders
```

---

## Error State Design

```
┌─────────────────────────────────┐
│                                 │
│  Blog Not Found                 │  ← Large heading
│                                 │
│  Sorry, we couldn't find the    │
│  blog post you're looking for.  │  ← Explanation
│                                 │
│  [← Back to Blog]               │  ← Orange button
│                                 │
└─────────────────────────────────┘
```

---

## Typography Hierarchy

```
Level 1: Page Title (h1)
  ↓ 56px bold, dark gray

Level 2: Content Headings (h2)
  ↓ 30px bold, dark gray, 2rem top margin

Level 3: Sub-headings (h3)
  ↓ 22px semibold, medium gray, 1.5rem top margin

Level 4: Body Text (p)
  ↓ 17px normal, medium gray, 1.5 line-height

Level 5: Meta Info
  ↓ 14-16px medium, light gray

Level 6: Small Text (tags, labels)
  ↓ 14px medium, medium gray
```

---

## Color Usage Guide

| Element | Color | Hex |
|---------|-------|-----|
| Page background | Gray 50 | #F9FAFB |
| Card background | White | #FFFFFF |
| Title text | Gray 900 | #111827 |
| Body text | Gray 700 | #374151 |
| Secondary text | Gray 600 | #4B5563 |
| Meta text | Gray 700 | #374151 |
| Borders | Gray 200 | #E5E7EB |
| Accent color | Orange 500 | #F97316 |
| Accent light | Orange 100 | #FED7AA |
| Hover background | Orange 50 | #FFF7ED |

---

## Motion & Transitions

### All Transitions Use
```css
transition: all 300ms ease-in-out;
/* Except for page load which uses 600ms ease-out */
```

### Easing Functions
```
Page load:    cubic-bezier(0.16, 1, 0.3, 1) [ease-out]
Interactions: cubic-bezier(0.4, 0, 0.2, 1) [ease-in-out]
Animations:   ease-out for entrance, ease-in-out for others
```

---

## Accessibility Visual Indicators

### Focus States (Keyboard Navigation)
```
All interactive elements have visible focus rings

Button focus:
  - Outline: 2px solid orange
  - Outline-offset: 2px
  
Link focus:
  - Underline appears
  - Color changes to orange
```

### High Contrast Mode Support
```
✅ Text has sufficient contrast (WCAG AA)
✅ Colors are not the only indicator
✅ Icons have text labels
✅ Borders visible without color
```

---

**Reference Created:** January 27, 2026  
**Version:** 1.0.0  
**Status:** ✅ Complete
