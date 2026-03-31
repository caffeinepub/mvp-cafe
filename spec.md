# MVP Cafe Website

## Current State
New project. Empty backend actor and no frontend pages exist yet.

## Requested Changes (Diff)

### Add
- Full multi-page React SPA: Home, Menu, Events, Contact
- Sticky navbar with transparent-to-frosted-glass scroll effect, hamburger mobile menu
- Footer with logo, tagline, quick links, opening hours, social icons
- Home: full-screen parallax hero with Ken Burns zoom, word-by-word text reveal, CTA buttons, horizontal auto-scroll photo strip, About section, 3 featured item cards, testimonials carousel, Instagram 6-photo grid, "No Home Delivery" badge
- Menu: hero banner, sticky filter tabs (All/Coffee/Beverages/Snacks/Food), menu cards with Unsplash images, price in INR, veg/non-veg dot, hover lift
- Events: hero, event cards with date/time/description, Coming Soon state, past events section
- Contact: hero, info cards (address, phone, hours, no delivery), embedded Google Map, contact form, social links
- Micro-interactions: coffee cup loading animation, scroll progress bar, back-to-top button, form success animation
- Animations: Ken Burns hero, staggered word reveal, fade+slide-up on scroll, gallery cascade, button glow pulse
- Google Fonts: Playfair Display, Inter, Dancing Script
- Custom color palette: espresso brown, latte beige, gold, cream background
- SEO: title, meta description, alt text

### Modify
- index.html: add Google Fonts link, meta tags, page title

### Remove
- Nothing (new project)

## Implementation Plan
1. Set up index.html with Google Fonts and meta tags
2. Configure Tailwind with custom color tokens and font families
3. Build reusable components: Navbar, Footer, ScrollProgress, BackToTop, LoadingScreen
4. Build Home page with all sections
5. Build Menu page with filter tabs and menu cards
6. Build Events page
7. Build Contact page with form
8. Set up React Router for page navigation
9. Implement all animations using Intersection Observer and CSS keyframes
10. Ensure full mobile responsiveness
