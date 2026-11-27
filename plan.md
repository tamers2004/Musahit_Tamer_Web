# PROJECT PLAN — EYAL SOFTWARE
## Complete Website Redesign & Digital Brand Transformation

**Project:** Eyal Software Solutions Ltd. — אייל פתרונות תוכנה בע"מ  
**Website:** https://www.eyalcomp.co.il/  
**Technology:** React + Vite + TypeScript + Tailwind CSS  
**Language:** Hebrew (100% RTL)  
**Design Direction:** Ultra-modern, premium, minimal, light, technology-driven.

---

# 1. PROJECT VISION

We are not simply updating an existing website.

We are transforming the digital identity of Eyal Software into a premium, modern technology brand.

The existing website feels outdated and does not properly communicate the company's experience, technology, products, or professionalism.

The new website must feel like it belongs to a successful international SaaS company in 2026.

Think of the design quality and experience of:
- Linear
- Stripe
- Apple
- Vercel
- Framer
- Modern enterprise SaaS platforms

Do not copy these websites. Use them as inspiration for their attention to detail, typography, whitespace, animations, visual hierarchy, and interaction quality.

**The final result must feel exceptionally modern, polished, sophisticated, and intentional.**

# 2. ABSOLUTE DESIGN REQUIREMENTS

These requirements are mandatory.

### Visual direction

- Light theme ONLY.
- White, off-white, and very light gray backgrounds.
- Deep navy, electric blue, and subtle blue gradients as accent colors.
- Modern typography with strong visual hierarchy.
- Large, confident headlines.
- Generous whitespace.
- Beautifully designed cards with subtle borders and shadows.
- Modern rounded geometry, without making everything excessively rounded.
- Subtle glass effects where appropriate.
- Smooth transitions and sophisticated micro-interactions.
- Consistent spacing and a professional design system.

### Absolutely forbidden

- Dark theme.
- Stock photography.
- Random automotive photographs.
- Generic business illustrations.
- Old-fashioned corporate layouts.
- Excessive gradients.
- Excessive glassmorphism.
- Generic Bootstrap-looking components.
- Huge collections of meaningless cards.
- Unnecessary animations that hurt performance.
- Emoji as primary visual elements.
- Generic AI-generated website aesthetics.

**IMPORTANT: Do not use photos anywhere on the website.**

Instead, create the visual identity using:
- Custom CSS graphics.
- SVG illustrations.
- Abstract geometric shapes.
- 3D objects and environments.
- Product interface mockups built with actual HTML/CSS.
- Animated typography.
- Subtle particle and lighting effects.
- Beautiful diagrams showing how products and integrations work.

The website should look premium even when all animations are disabled.

# 3. TECHNOLOGY STACK

Build using:

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion (Motion) for animations.
- Lucide React for icons.
- Three.js / React Three Fiber for selected 3D experiences.
- GSAP only if a particular complex animation genuinely requires it.

Use modern, stable versions of dependencies compatible with the project.

### Architecture

Create a clean and scalable architecture:

src/
- components/
  - layout/
  - navigation/
  - sections/
  - ui/
  - animations/
  - 3d/
- pages/
- hooks/
- data/
- assets/
- styles/
- lib/

Use reusable components and centralized content data.

Avoid giant components and duplicated code.

Do not introduce unnecessary dependencies.

# 4. RTL AND HEBREW — CRITICAL

The entire website must be written in Hebrew.

Set the document direction correctly:

<html lang="he" dir="rtl">

Requirements:

- Native RTL layout throughout.
- Correct Hebrew typography.
- Proper right-to-left navigation.
- Correct alignment of text and icons.
- Correct RTL behavior on forms.
- Correct handling of Hebrew and English mixed text.
- Correct handling of telephone numbers, email addresses, URLs, and technical terminology.
- Responsive RTL mobile navigation.

Use a high-quality Hebrew font such as Heebo or Assistant.

Do not simply mirror an LTR website. Design the entire experience specifically for Hebrew.

# 5. DESIGN SYSTEM

Create a centralized design system.

Suggested palette:

- Primary background: #FFFFFF
- Secondary background: #F7F9FC
- Soft blue background: #EEF4FF
- Primary text: #111827
- Secondary text: #64748B
- Primary blue: #2563EB
- Deep blue: #173B8F
- Border: #E5EAF2

Use these as starting points, not rigid limitations.

### Typography

Create a clear hierarchy:

- Hero headline: oversized, bold, expressive.
- Section headings: strong and concise.
- Body text: comfortable and readable.
- Labels: small, clean, subtle.
- Buttons: confident and well-balanced.

Use CSS variables for colors, spacing, radii, and typography.

# 6. WEBSITE STRUCTURE

Build a complete multi-section company website.

## A. Navigation

Create a premium floating or fixed navigation bar.

Requirements:

- Company logo.
- Main navigation.
- Products dropdown.
- About.
- Services.
- Customers.
- Contact.
- Prominent CTA: "תיאום הדגמה".
- Responsive mobile menu.

Navigation should be elegant, minimal, and extremely polished.

Use subtle backdrop blur and a refined border when appropriate.

## B. Hero Section — The Most Important Section

This section must immediately communicate that Eyal Software is a serious technology company.

Suggested headline:

"מנהלים את עולם הרכב.
בצורה חכמה יותר."

Supporting text:

"אייל פתרונות תוכנה מפתחת מערכות מתקדמות לניהול מוסכים, מרכזי שירות ועסקים. טכנולוגיה חכמה, ניסיון של שנים ופתרונות שמייעלים כל שלב בעבודה."

Primary CTA:
"תיאום הדגמה"

Secondary CTA:
"הכירו את הפתרונות שלנו"

### Hero visual

Do NOT use a photograph.

Create an impressive custom visual using one of the following directions:

- An interactive 3D abstract technological object.
- Floating software interface panels.
- A sophisticated geometric 3D composition.
- A custom animated visualization of a modern garage management system.

The hero should be visually striking but not overwhelming.

The headline must remain the main focus.

Make the composition work beautifully in RTL.

## C. Trust / Company Experience

Create a sophisticated trust section.

Communicate:

- Extensive experience in software solutions.
- More than 25 years of accumulated experience, subject to verification.
- Large customer base.
- Experience in the automotive industry.
- Support and professional guidance.

Use customer logos only if they can be obtained and verified.

Do not invent customer numbers, certifications, partnerships, or statistics.

## D. Products Section

This is one of the most important parts of the website.

Create a premium product showcase with a distinctive visual identity for every product.

### Product 1 — מוסכית 2020

The main product.

Description:

"מערכת מקצועית לניהול מוסכים ומרכזי שירות, המאפשרת לנהל את הפעילות העסקית והתפעולית במקום אחד."

Showcase capabilities such as:

- ניהול כרטיסי עבודה.
- ניהול לקוחות ורכבים.
- ניהול מלאי וחלפים.
- ניהול חשבוניות ותשלומים.
- דוחות ובקרה.
- ניהול מרכזי שירות.
- ממשקים ואינטגרציות.
- עבודה בסביבה מקומית ובענן.
- תמיכה במובייל ובטאבלטים.

Use a beautiful custom software dashboard mockup.

The mockup should be built with HTML and CSS, not a screenshot.

### Product 2 — מערכת בדיקת קנייה לרכב

Description:

"מערכת מקצועית למכוני בדיקות רכב, המייעלת את תהליך הבדיקה ומרכזת את המידע בצורה ברורה ומדויקת."

Show:

- טופסי בדיקה.
- ריכוז ליקויים.
- ציונים משוכללים.
- דוחות וגרפים.
- הפקת תוצאות בדיקה.

Create an elegant interface visualization.

### Product 3 — אופק פתרונות

Description:

"פתרון תוכנה לניהול עסקים, המאפשר לנהל מסמכים, לקוחות, מכירות ופעילות עסקית בצורה יעילה."

### Product 4 — SMSender

Description:

"פתרון לשליחת הודעות SMS ישירות ממערכות התוכנה, לתזכורות, עדכונים והודעות ללקוחות."

### Additional solutions

Present additional services and integrations as a separate section:

- סליקת אשראי באמצעות Cardcom.
- מודולים והרחבות למוסכית.
- פתרונות לניהול לקוחות.
- ממשקים למערכות חיצוניות.
- פתרונות תפעוליים למרכזי שירות.

Do not invent features that are not verified.

Each product should have:
- A clear title.
- A compelling description.
- A custom visual.
- Key benefits.
- A CTA leading to its dedicated page.

## E. Why Eyal Software?

Create a beautiful editorial-style section explaining the company's advantages.

Suggested headline:

"לא רק תוכנה.
שותפים להצלחה שלכם."

Four pillars:

1. ניסיון מקצועי — ניסיון מצטבר בעולם מערכות התוכנה.
2. התמחות בענף הרכב — הבנה עמוקה של תהליכי העבודה במוסכים ובמרכזי שירות.
3. שירות וליווי — תמיכה טכנית, הדרכות וליווי מקצועי.
4. פתרונות מתקדמים — מערכות, מודולים ואינטגרציות המותאמים לצרכים העסקיים.

Design this section creatively. Avoid four boring identical cards.

## F. Services and Support

Create a premium section dedicated to the company's service capabilities.

Include:

- מרכז תמיכה HELP DESK.
- שליטה מרחוק.
- הדרכות והטמעה.
- הסמכת עובדים.
- ליווי מקצועי.
- שירות לקוחות.

Suggested headline:

"הטכנולוגיה שלנו.
האנשים שלנו לצדכם."

Include a prominent CTA to contact support.

## G. Customers

Create an elegant customer showcase.

Use actual customer logos only when available and authorized.

Possible layout:
- Refined logo grid.
- Horizontal logo marquee.
- Minimal customer showcase.

Do not use customer photographs.

Do not fabricate testimonials or customer reviews.

## H. What's New / Updates

Build a modern news and updates section.

It should support:
- New modules.
- Product updates.
- New integrations.
- Company announcements.
- Promotions.

Use structured cards with dates, categories, titles, and descriptions.

Make the content data-driven so it can be updated easily.

## I. Contact Section

Create an exceptionally polished contact section.

Suggested headline:

"בואו נדבר על העסק שלכם."

Supporting text:

"נשמח להכיר את הצרכים שלכם ולהציג לכם כיצד הפתרונות שלנו יכולים לייעל את העבודה."

Include:

- שם מלא.
- שם העסק.
- טלפון.
- כתובת דוא"ל.
- סוג הפתרון המבוקש.
- הודעה.

CTA: "שליחת פנייה"

Add proper validation and clear success/error states.

Do not pretend a form submits successfully unless an actual backend or email integration exists.

Display the company's existing contact information:

אייל פתרונות תוכנה בע"מ

טלפון: 03-9619611

דוא"ל: fd@eyalcomp.co.il

כתובת: מרכז עזריאלי, בניין B, הרוקמים 26, חולון.

# 7. 3D AND INTERACTIVE EXPERIENCES

Three.js should be used selectively and intelligently.

The goal is to create a premium technology experience, not a gaming website.

Potential experiences:

1. Hero: An abstract floating 3D geometric object.
2. Product showcase: Floating UI panels with subtle depth.
3. Section transitions: Subtle animated geometric elements.
4. Interactive product visualization: A visual representation of how different business modules connect.

Requirements:

- Smooth animations.
- Responsive behavior.
- Optimized rendering.
- Reduced-motion support.
- Lazy loading of heavy 3D components.
- No unnecessary WebGL on mobile.
- Graceful fallback when WebGL is unavailable.

Do not sacrifice performance for visual effects.

# 8. ANIMATIONS AND MICRO-INTERACTIONS

Animations are an important part of the experience.

Implement:

- Smooth page entrance.
- Scroll-triggered section reveals.
- Subtle staggered text animations.
- Sophisticated hover effects.
- Button interaction states.
- Animated navigation.
- Smooth transitions between sections.
- Subtle parallax where appropriate.
- Interactive product mockups.

Animations must feel intentional, premium, and fast.

Avoid excessive movement.

Respect prefers-reduced-motion.

# 9. RESPONSIVE DESIGN

The website must be fully responsive.

Design and test:

- Large desktop screens.
- Standard desktop screens.
- Laptops.
- Tablets.
- Mobile phones.

Do not simply shrink desktop elements.

Create a genuinely designed mobile experience.

Special attention to:

- Hebrew RTL navigation.
- Hero composition.
- Typography scaling.
- Product showcase.
- Buttons and forms.
- 3D performance.

# 10. SEO AND ACCESSIBILITY

Implement:

- Hebrew page titles.
- Meta descriptions.
- Open Graph metadata.
- Semantic HTML.
- Proper heading hierarchy.
- Accessible forms.
- Keyboard navigation.
- Visible focus states.
- Image-free descriptive visual elements.
- Sitemap.
- Robots.txt.
- Canonical URLs where appropriate.

Use descriptive Hebrew URLs for dedicated product pages where practical.

# 11. PERFORMANCE AND CODE QUALITY

The site must be fast.

Requirements:

- Vite production build.
- Code splitting.
- Lazy loading.
- Optimized assets.
- Minimal unnecessary JavaScript.
- Avoid layout shifts.
- Avoid unnecessary dependencies.
- Proper TypeScript typing.
- Reusable components.
- Clean and maintainable code.
- No console errors.
- No broken links.
- No placeholder buttons that do nothing.

Target excellent Lighthouse performance, accessibility, SEO, and best practices scores.

# 12. IMPLEMENTATION STRATEGY

Work in clearly defined phases.

### Phase 1 — Inspect

Before coding:

- Inspect the existing repository.
- Understand the current stack.
- Inspect existing assets and logo.
- Identify reusable content.
- Review the existing company website.
- Identify any existing functionality that must be preserved.

Do not destroy existing working functionality without understanding it.

### Phase 2 — Foundation

- Configure React and Vite.
- Configure TypeScript.
- Configure Tailwind CSS.
- Establish RTL globally.
- Configure typography.
- Build the design system.
- Set up routing if needed.
- Establish reusable components.

### Phase 3 — Main Experience

Build:

- Navigation.
- Hero.
- Trust section.
- Products showcase.
- Company advantages.
- Services.
- Customers.
- News.
- Contact.
- Footer.

Prioritize exceptional design quality over rushing through sections.

### Phase 4 — Visual Excellence

- Add custom SVG graphics.
- Add selected 3D elements.
- Add motion.
- Polish all interactions.
- Refine typography and spacing.
- Ensure consistent visual language.

### Phase 5 — Responsive and Testing

- Test all screen sizes.
- Verify RTL behavior.
- Test all navigation links.
- Test forms.
- Test animation performance.
- Test WebGL fallback.
- Run production build.
- Fix all TypeScript errors.
- Fix all console errors.

# 13. IMPORTANT CONTENT RULES

The company is an established Israeli software company.

Maintain a professional, trustworthy, business-oriented tone.

All customer-facing website content must be in Hebrew.

Do not use English marketing copy in the visible interface, except for actual product names and standard technical terminology.

Do not invent:
- Customer statistics.
- Certifications.
- Awards.
- Product capabilities.
- Customer testimonials.
- Partnerships.
- Performance statistics.

Use the existing website as the initial factual source.

Where information is missing, build the design so the content can be added later.

# 14. FINAL DESIGN QUALITY CHECKLIST

Before considering the project complete, verify:

- [ ] The website looks completely different from the old website.
- [ ] It feels like a premium international software company.
- [ ] The entire interface is Hebrew and RTL.
- [ ] The visual theme is light.
- [ ] No stock photographs are used.
- [ ] The hero section is impressive.
- [ ] Product sections have custom visualizations.
- [ ] 3D elements are purposeful and optimized.
- [ ] Animations are smooth.
- [ ] Mobile experience is excellent.
- [ ] All buttons and links work.
- [ ] Contact information is accurate.
- [ ] Forms have real functionality or clearly documented integration requirements.
- [ ] The code is clean and maintainable.
- [ ] The production build succeeds.

# 15. MOST IMPORTANT INSTRUCTION TO OPENCODE

Do not interpret this project as a request to generate another generic SaaS landing page.

We want something genuinely distinctive.

Think like a senior creative director, a world-class product designer, and a senior frontend engineer working together.

Pay attention to every detail:

- The exact position of every element.
- The relationship between typography and whitespace.
- The visual balance of every section.
- The quality of every animation.
- The depth and subtlety of the visual effects.
- The experience of scrolling through the website.
- The way the website feels on a large screen and on a mobile phone.

Do not settle for the first acceptable design.

Explore strong visual directions, make deliberate design decisions, and refine the result until it feels exceptional.

**The goal is simple: When someone opens the new Eyal Software website, their first reaction should be: "Wow. This is a completely different level."**

Build a website that makes the company proud of its digital identity.