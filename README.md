# Parthu Reddy's Cricket Academy Website

A premium, modern, static multi-page website built for a Cricket Academy.

## Features

- **Static HTML/CSS/JS**: No frameworks, backend, or dependencies required.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing.
- **Modern Design**: Premium visual identity using a professional color palette.
- **Interactive Elements**:
  - Full-width hero carousel slider
  - Scroll reveal animations
  - Animated number counters
  - Gallery filtering and lightbox
  - Testimonial carousel
  - Client-side form validation
- **Easy Customization**: Uses CSS variables for colors, typography, and spacing. Content uses clear `[PLACEHOLDER]` tags for quick updates.

## Project Structure

```
cricket-academy/
│
├── index.html          # Home page with hero slider, features, and testimonials
├── about.html          # About the academy and Head Coach profile
├── coaches.html        # Detailed profiles of the coaching staff
├── programs.html       # Breakdown of all training programs
├── facilities.html     # Overview of academy infrastructure
├── achievements.html   # Tournament wins and player highlights
├── gallery.html        # Filterable image gallery with lightbox
├── contact.html        # Contact information and enquiry form
├── trial.html          # Comprehensive trial booking form
│
├── css/
│   └── style.css       # Main stylesheet with CSS variables
│
├── js/
│   └── main.js         # Vanilla JS for all interactions and animations
│
└── assets/
    ├── images/         # Image directory (add your images here)
    │   ├── hero-1.jpg
    │   ├── hero-2.jpg
    │   ├── hero-3.jpg
    │   ├── hero-4.jpg
    │   └── coach.jpg
    └── icons/          # Icon directory (optional)
```

## How to Use

1. **Deploying**: Since this is a static website, you can host it directly on platforms like GitHub Pages, Netlify, Vercel, or any standard web server by simply uploading the files.
2. **Replacing Images**: Replace the files in `assets/images/` with your own photos. Ensure they are named `hero-1.jpg`, `hero-2.jpg`, etc., or update the paths in the HTML files.
3. **Updating Content**: Search the HTML files for `[` to find all remaining placeholders (e.g., `[PHONE NUMBER]`, `[EMAIL ADDRESS]`) and replace them with your actual details.
4. **Changing Colors**: Open `css/style.css` and update the variables under `:root` to match your academy's branding.

## Forms

The `contact.html` and `trial.html` forms are currently set up for front-end demonstration with JavaScript validation. To make them functional, you can point the `<form>` `action` attribute to a service like Formspree or Netlify Forms.
