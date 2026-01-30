# Portfolio Page - Implementation Guide

## Overview
Professional portfolio page with filtering, responsive grid, and hover effects. Displays projects with optional video badges and smooth animations.

## Features

✅ **Filter System**
- Filter buttons: All, Illustration, Media, Video
- Active state highlighting with accent color
- Smooth filtering without page reload
- Empty state message for no results

✅ **Responsive Grid**
- 1 column on mobile (sm)
- 2 columns on tablet (md)
- 3 columns on desktop (lg)
- Automatic aspect-square sizing
- Consistent gap spacing

✅ **Hover Effects**
- Image scale-up on hover (scale-105)
- Title bar slides up from bottom
- Overlay darkening effect
- Smooth transitions (300ms)

✅ **Video Badges**
- Orange badge appears for Video type projects
- Positioned at top-right
- Always visible (not hover-dependent)

✅ **Project Click Navigation**
- Clicking a project navigates to `/portfolio/{projectId}`
- Ready for detail page implementation
- Full cursor pointer on hover

## File Structure

### Configuration: `src/config/portfolio.js`
```javascript
export const PORTFOLIO_TITLE = 'My Best Works';       // Subtitle/badge text
export const PORTFOLIO_FILTERS = [...];              // Filter button labels
export const PORTFOLIO_PROJECTS = [                  // Project data array
  {
    id: 1,                                          // Unique identifier
    type: 'Media|Illustration|Video',              // Filter category
    title: 'Project Title',                         // Display name
    image: '/images/portfolio/project-1.jpg',      // Image path (or null)
  },
  // ...
];
```

### Component: `src/pages/Portfolio.jsx`
- State management: `activeFilter`
- Filtering logic: Filter projects based on selected category
- Navigation: Click handler routes to project detail page
- Rendering: Grid layout with hover interactions

## How to Add Projects

### Step 1: Prepare Images
Place project images in `/public/images/portfolio/`:
```
public/images/portfolio/
├── project-1.jpg
├── project-2.jpg
├── project-3.jpg
└── ...
```

### Step 2: Update Configuration
Edit `src/config/portfolio.js`:
```javascript
export const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    type: 'Media',
    title: 'Modern Conference Room',
    image: '/images/portfolio/project-1.jpg',  // Path to your image
  },
  // Add more projects...
];
```

### Step 3: Types
Use one of these types for each project:
- `'All'` - Shows in all filters (don't use as project type)
- `'Illustration'` - Design/illustration projects
- `'Media'` - Photos/media projects
- `'Video'` - Video projects (displays badge)

### Step 4: Refresh Browser
Images appear automatically with hot reload.

## Styling Details

### Filter Buttons
```javascript
// Active state
className="bg-accent text-white"

// Inactive state
className="bg-gray-100 text-gray-600 hover:bg-gray-200"
```

### Project Cards
```javascript
// Container
className="group relative aspect-square overflow-hidden rounded-lg bg-gray-200 cursor-pointer"

// Image with scale-up hover effect
className="...transition-transform duration-300 group-hover:scale-105"

// Title bar slides up on hover
className="...translate-y-full group-hover:translate-y-0 transition-transform duration-300"

// Overlay darkens on hover
className="...bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"
```

## Placeholder Behavior

When image is `null`:
- Gray gradient background appears
- Project type displayed as text
- Fully functional (no errors)
- Professional fallback UI

## Project Detail Page (Future)

When clicking a project:
- Current: Routes to `/portfolio/{projectId}`
- Next: Create `Portfolio/[id].jsx` component
- Show full project details, images, description

## Accessibility

- Filter buttons: Semantic `<button>` elements
- Images: `alt` text from project title
- Keyboard navigation: Tab through filters/projects
- Color contrast: Meets WCAG standards

## Data Structure Template

```javascript
{
  id: unique_number,
  type: 'Media' | 'Illustration' | 'Video',
  title: 'Display Title',
  image: '/images/portfolio/filename.jpg',  // or null
  // Optional future fields:
  // description: 'Project description',
  // tags: ['tag1', 'tag2'],
  // link: 'https://project-url.com',
  // year: 2024,
}
```

## Responsive Behavior

| Screen | Columns | Gap | Padding |
|--------|---------|-----|---------|
| Mobile | 1 | 24px | 24px |
| Tablet | 2 | 24px | 32px |
| Desktop | 3 | 32px | 40px |

## Common Tasks

### Add New Filter
Edit `src/config/portfolio.js`:
```javascript
export const PORTFOLIO_FILTERS = ['All', 'Illustration', 'Media', 'Video', 'NEW_TYPE'];
```
Then add projects with `type: 'NEW_TYPE'`.

### Change Grid Columns
Edit `src/pages/Portfolio.jsx` grid class:
```jsx
// Current: 3 columns on lg
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

// To 4 columns:
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
```

### Adjust Hover Scale
Edit Portfolio.jsx image className:
```jsx
// Current: scale-105
className="...group-hover:scale-105"

// Options: scale-110, scale-125, etc.
className="...group-hover:scale-110"
```

### Change Title Bar Animation
Edit Portfolio.jsx title className:
```jsx
// Current: slides up from bottom
className="...translate-y-full group-hover:translate-y-0"

// Options:
// Fade in: Add "opacity-0 group-hover:opacity-100"
// Slide in from top: "group-hover:-translate-y-10"
```

## Integration Points

- **Routing**: App.jsx routes `/portfolio` to this component
- **Sidebar**: "Portfolio" nav link navigates here
- **Config**: All data from `src/config/portfolio.js`
- **Images**: Served from `/public/images/portfolio/`
- **Detail Page**: Ready for `/portfolio/:id` route

## Production Checklist

✅ Configuration created with sample data
✅ Filtering system functional
✅ Responsive grid working
✅ Hover effects smooth
✅ Video badges display correctly
✅ Navigation routes ready
✅ Placeholder UI working
✅ No console errors
✅ Mobile/tablet/desktop tested

---

**Status: ✅ READY**

Portfolio page is fully functional with placeholder images. Add images to `public/images/portfolio/` and update config to display your work.
