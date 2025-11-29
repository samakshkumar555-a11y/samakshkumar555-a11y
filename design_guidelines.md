# Parampara Bites Landing Page Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from premium food/hospitality brands like Airbnb (for visual storytelling) and artisanal e-commerce sites emphasizing craftsmanship and tradition. This experience-focused design prioritizes emotional connection through rich imagery and elegant presentation.

## Typography Hierarchy

**Primary Font**: Playfair Display (Google Fonts) - serif for headings, conveying elegance and tradition
**Secondary Font**: Inter (Google Fonts) - sans-serif for body text, ensuring readability

**Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl lg:text-5xl, font-semibold
- Subheadings: text-xl md:text-2xl, font-medium
- Body Text: text-base md:text-lg, font-normal
- Small Text: text-sm, font-light

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, and 20 for consistency
- Section padding: py-16 md:py-20 lg:py-24
- Component gaps: gap-6 to gap-12
- Container max-width: max-w-7xl with px-6 md:px-8

## Page Structure

### 1. Hero Section (80vh minimum)
- Full-width hero image (use provided "parampara bites cover" image as background)
- Centered content with translucent overlay for text readability
- Logo placement at top-center or integrated into headline
- Headline: "Parampara Bites" with tagline "Connecting Through Tradition" below
- Primary CTA button with blurred background (backdrop-blur-md bg-white/20)
- Secondary supporting text about heritage sweets

### 2. Story/About Section
- Two-column layout (lg:grid-cols-2)
- Left: Brand story text with decorative traditional motifs
- Right: Curated image from provided assets
- Rich paragraph describing tradition, heritage, and craftsmanship
- Trust indicators: "Handcrafted with Traditional Recipes" badge

### 3. Product Showcase Section
- Three-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Feature 6 product cards using provided sweet images
- Each card: Large image, product name, brief description, decorative border
- Hover effect: subtle scale transform (hover:scale-105 transition-transform)
- Categories: Thekua, Traditional Sweets, Festival Specials

### 4. Featured Products Highlight
- Two-column asymmetric layout
- Left: Large hero product image (60% width)
- Right: Stacked smaller images with descriptions (40% width)
- Emphasize premium offerings or seasonal specials

### 5. Testimonials/Social Proof
- Two-column grid (md:grid-cols-2)
- 4 customer testimonials with decorative quotation marks
- Include customer names and brief context
- Decorative divider elements between sections

### 6. Contact Section
- Split layout (lg:grid-cols-5)
- Left column (lg:col-span-2): Contact information, business hours, social links
- Right column (lg:col-span-3): Contact form
- Form fields: Name, Email, Phone, Message (textarea)
- Submit button with traditional decorative element
- Include small decorative mandala or rangoli pattern accent

### 7. Footer
- Three-column grid (md:grid-cols-3)
- Column 1: Logo and brief tagline
- Column 2: Quick links (About, Products, Contact)
- Column 3: Newsletter signup with single email input
- Bottom bar: Copyright and social media icons

## Component Specifications

**Buttons**:
- Rounded corners: rounded-lg
- Generous padding: px-8 py-4
- Bold text: font-semibold
- Subtle shadow: shadow-lg
- Blurred backgrounds for hero CTAs

**Cards**:
- Subtle border: border border-opacity-20
- Rounded: rounded-xl
- Padding: p-6
- Shadow on hover: hover:shadow-2xl transition-shadow

**Form Inputs**:
- Rounded: rounded-md
- Border: border-2
- Padding: px-4 py-3
- Focus state: ring-2 ring-offset-2

## Images

**Required Images**:
1. **Hero Background**: Use "parampara bites cover" - full-width, high-quality, slightly darkened overlay for text contrast
2. **Product Grid**: Display all three provided sweet images prominently in product showcase
3. **About Section**: Use one branded image showing traditional preparation or heritage elements
4. **Decorative Accents**: Small traditional Indian motifs (paisley, mandala) as subtle decorative elements between sections

**Image Treatment**:
- Rounded corners on product images: rounded-lg
- Subtle borders with traditional patterns
- Consistent aspect ratios for grid consistency (4:3 for products)

## Icons
Use **Heroicons** (outline style) via CDN for clean, modern iconography:
- Shopping bag for products
- Phone/envelope for contact
- Stars for testimonials
- Arrow right for CTAs

## Decorative Elements
- Traditional Indian borders/dividers between sections
- Subtle paisley or mandala patterns as background accents (low opacity)
- Decorative corner elements on cards
- Traditional floral motifs flanking section headings

## Animations
**Minimal, purposeful animations**:
- Scroll-triggered fade-in for sections (opacity and translateY)
- Product card hover lift effect
- Button hover states (subtle scale)
- Form focus states
- No distracting or continuous animations

## Responsive Behavior
- Mobile: Single column, stacked sections, full-width images
- Tablet: Two-column grids where appropriate
- Desktop: Full multi-column layouts with asymmetric emphasis