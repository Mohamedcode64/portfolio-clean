# Quick Start: Adding Images to Your Portfolio

## Current Status ✅
- Folder structure is ready
- Config files are set up
- App runs perfectly with null/placeholder images
- Ready for static hosting (Vercel, Netlify, Hostinger)

## How to Add Images

### 1. About Profile Image
```
1. Save your profile photo to:
   public/images/about/profile.jpg

2. Open src/config/site.js and change:
   export const aboutImageSrc = '/images/about/profile.jpg';

3. Refresh browser - image appears
```

### 2. Client Logos
```
1. Save logos to:
   public/images/clients/
   
   Examples:
   - mountain.png
   - acme-corp.png
   - design-co.png

2. Open src/config/about.js and update:
   export const CLIENTS = [
     { name: 'Mountain', logo: '/images/clients/mountain.png' },
     { name: 'Acme Corp', logo: '/images/clients/acme-corp.png' },
   ];

3. Refresh - logos appear
```

### 3. Testimonial Avatars
```
1. Save avatars to:
   public/images/testimonials/
   
   Examples:
   - maria-richardson.jpg
   - john-doe.jpg

2. Open src/config/about.js and update:
   export const TESTIMONIALS = [
     { 
       id: '1', 
       text: 'Quote...', 
       name: 'Maria Richardson', 
       title: 'LINDSEY\'S LUMBER', 
       image: '/images/testimonials/maria-richardson.jpg' 
     },
   ];

3. Refresh - avatars appear
```

### 4. CV/Resume File
```
1. Save your PDF to:
   public/cv/Abdallah-ElHassany-CV.pdf

2. Download button already works
   (configured in src/config/site.js)

3. Refresh - CV downloads correctly
```

## Folder Reference
```
public/
├── images/
│   ├── about/          → Your profile photo
│   ├── clients/        → Client logos
│   ├── testimonials/   → Avatar photos
│   ├── portfolio/      → (Future: portfolio images)
│   └── blog/           → (Future: blog images)
├── cv/                 → Your CV PDF
└── vite.svg
```

## File Path Rules
- ✅ Use `/images/about/profile.jpg`
- ✅ Use `/images/clients/logo.png`
- ❌ Don't use `../images/...`
- ❌ Don't use `src/...`
- ❌ Don't use relative imports

## Config Files to Edit
1. `src/config/site.js` - Avatar, About image, CV path
2. `src/config/about.js` - Clients logos, Testimonial avatars
3. `src/config/resume.js` - (No images yet)

## Testing
1. Add an image file to public/images/
2. Update config with the path
3. Refresh browser (should see image immediately)
4. If image doesn't appear, check:
   - File exists in public folder
   - Path in config is correct
   - Browser cache cleared

## Deployment
When deploying to Vercel/Netlify/Hostinger:
- Just upload the entire `public/` folder
- All paths are absolute and will work on live site
- No special setup needed

## Questions?
See ASSETS_GUIDE.md for complete documentation.
