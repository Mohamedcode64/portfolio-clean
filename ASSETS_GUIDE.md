# Static Assets Structure Guide

## Overview
This project uses a static assets folder structure (`/public`) for all images and downloadable files. All paths in config files reference these static assets using absolute paths starting with `/`.

## Folder Structure

```
public/
├── images/
│   ├── about/
│   │   └── [About Me section images]
│   ├── clients/
│   │   └── [Client logo images]
│   ├── testimonials/
│   │   └── [Testimonial avatar images]
│   ├── portfolio/
│   │   └── [Portfolio project images]
│   └── blog/
│       └── [Blog post thumbnail images]
├── cv/
│   └── [CV/Resume PDF files]
└── vite.svg
```

## How to Add Images

### 1. About Profile Image
- **Location**: `/public/images/about/`
- **Expected file**: `profile.jpg` (or `.png`)
- **Config reference**: [src/config/site.js](src/config/site.js)
  ```javascript
  export const aboutImageSrc = '/images/about/profile.jpg';
  ```

### 2. Client Logos
- **Location**: `/public/images/clients/`
- **Naming convention**: `client-name.png` (lowercase, hyphens for spaces)
- **Config reference**: [src/config/about.js](src/config/about.js)
  ```javascript
  export const CLIENTS = [
    { name: 'Mountain', logo: '/images/clients/mountain.png' },
    { name: 'Hamburger', logo: '/images/clients/hamburger.png' },
    // ...
  ];
  ```

### 3. Testimonial Avatars
- **Location**: `/public/images/testimonials/`
- **Naming convention**: `avatar-name.jpg` (lowercase, hyphens for spaces)
- **Config reference**: [src/config/about.js](src/config/about.js)
  ```javascript
  export const TESTIMONIALS = [
    { 
      id: '1', 
      text: 'Quote...', 
      name: 'Maria Richardson', 
      title: 'LINDSEY\'S LUMBER', 
      image: '/images/testimonials/maria-richardson.jpg' 
    },
    // ...
  ];
  ```

### 4. Portfolio Images
- **Location**: `/public/images/portfolio/`
- **Expected format**: Project thumbnails, project screenshots
- **Future reference**: Will be used when Portfolio page is built

### 5. Blog Images
- **Location**: `/public/images/blog/`
- **Expected format**: Blog post thumbnails, article images
- **Future reference**: Will be used when Blog page is built

### 6. CV/Resume File
- **Location**: `/public/cv/`
- **Expected file**: `Abdallah-ElHassany-CV.pdf`
- **Config reference**: [src/config/site.js](src/config/site.js)
  ```javascript
  export const cvUrl = '/cv/Abdallah-ElHassany-CV.pdf';
  ```
- **Usage**: Download button in Resume page and About page (if added)

## Image Path Format

All image paths in config files follow this format:
```
/images/[category]/[filename.ext]
```

**Examples:**
- `/images/about/profile.jpg`
- `/images/clients/mountain.png`
- `/images/testimonials/maria-richardson.jpg`
- `/images/portfolio/project-1.jpg`
- `/images/blog/post-1.jpg`

## Adding Images to Config Files

### Step 1: Place image in correct `/public/images/` subfolder
```
public/images/clients/my-company.png
```

### Step 2: Update config file with the correct path
```javascript
// src/config/about.js
export const CLIENTS = [
  { name: 'My Company', logo: '/images/clients/my-company.png' },
  // ...
];
```

### Step 3: App will display image automatically
No component changes needed. The image will load via the config path.

## Null Image Handling

If an image is not available, set it to `null` in the config:

```javascript
{ 
  name: 'Client Name', 
  logo: null  // Shows gray placeholder
}
```

**Automatic Placeholders:**
- Client logos: Gray box
- Testimonial avatars: Gray circular placeholder
- About profile image: Gray box with dashed border

## Static Hosting Deployment

This setup is ready for static hosting:
- **Vercel**: Upload `/public` folder automatically
- **Netlify**: Upload `/public` folder automatically
- **Hostinger**: Upload `/public` folder via file manager
- **GitHub Pages**: Upload `/public` folder to repository

### Key Points for Deployment:
1. All image paths are absolute (start with `/`)
2. No relative imports from `src/`
3. No bundled image imports
4. CV file is served as-is from `/public/cv/`
5. No backend required

## Current Config References

### Site Config
- File: [src/config/site.js](src/config/site.js)
- Contains: Avatar, About image, CV URL

### About Config
- File: [src/config/about.js](src/config/about.js)
- Contains: Clients (logos), Testimonials (avatars)

### Resume Config
- File: [src/config/resume.js](src/config/resume.js)
- No image paths yet (for future enhancement)

## Tips

✅ **Do's:**
- Use descriptive, lowercase filenames
- Use hyphens for word separation (`my-company.png`)
- Keep image file sizes optimized (< 500KB each)
- Use consistent file formats (PNG for logos, JPG for photos)

❌ **Don'ts:**
- Don't use spaces in filenames
- Don't use CamelCase for file names
- Don't put images in `src/` folder
- Don't import images as modules
- Don't use relative paths in config

## Questions?

For any clarification, refer to:
1. Component implementations in `src/pages/`
2. Config files in `src/config/`
3. This guide (ASSETS_GUIDE.md)
