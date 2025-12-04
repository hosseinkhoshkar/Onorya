# Planning Guide

A stunning, minimal showcase website for ONORYA - an AI application that provides early-warning intelligence for human and organizational patterns, featuring multilingual support (EN/DE) and immersive animations.

**Experience Qualities**:
1. **Sophisticated** - Premium AI product feel with refined typography and precise spacing that communicates cutting-edge technology
2. **Intelligent** - Purposeful animations that guide attention and reveal information progressively, mirroring the AI's predictive capabilities
3. **Trustworthy** - Clean, professional design with clear information hierarchy that establishes credibility for enterprise-level intelligence

**Complexity Level**: Light Application (multiple features with basic state)
  - Multiple content sections with language switching, smooth scroll navigation, and interactive elements without requiring complex state management or user accounts

## Essential Features

### Language Switching (EN/DE)
- **Functionality**: Toggle between English and German content across all sections
- **Purpose**: Serve international audience in their preferred language
- **Trigger**: User clicks language toggle button in header
- **Progression**: Click toggle → Smooth content transition → All text updates to selected language → Preference persists
- **Success criteria**: All sections update instantly, choice persists across sessions

### Hero Section with CTA
- **Functionality**: Full-screen hero with animated headline, tagline, and primary action button
- **Purpose**: Immediately communicate ONORYA's value proposition and drive engagement
- **Trigger**: Page load
- **Progression**: Page loads → Headline fades in → Subtext appears → CTA button glows subtly
- **Success criteria**: Captures attention within 2 seconds, CTA clearly visible
- **Design**: White background with subtle gradient, centered text with max-width 800px

### Interactive Features Grid
- **Functionality**: Display key AI capabilities with icons and descriptions
- **Purpose**: Communicate core product features at a glance
- **Trigger**: User scrolls to features section
- **Progression**: Scroll into view → Cards fade up sequentially → Hover reveals additional detail
- **Success criteria**: All features visible, hover states feel responsive
- **Design**: Soft purple gradient background, centered large typography, minimal padding above next section

### Bento Grid Screenshots
- **Functionality**: Asymmetric grid showcasing product interface screenshots
- **Purpose**: Visual proof of product quality and design sophistication
- **Trigger**: User scrolls to screenshots section
- **Progression**: Scroll into view → Grid items appear with stagger → Hover enlarges images slightly
- **Success criteria**: Images display clearly, grid feels balanced
- **Design**: Warm peach/beige gradient, bento-style grid layout with varied card sizes

### Testimonials Carousel
- **Functionality**: Auto-rotating or manually navigable customer testimonials
- **Purpose**: Build trust through social proof
- **Trigger**: Auto-plays on view, manual controls available
- **Progression**: Section visible → Testimonials fade/slide → User can pause or navigate
- **Success criteria**: Smooth transitions, readable content, clear navigation
- **Design**: Continues soft purple gradient from features

### Product Lines Display
- **Functionality**: Showcase different ONORYA product offerings
- **Purpose**: Demonstrate breadth of solutions
- **Trigger**: Scroll into view
- **Progression**: Scroll → Product cards appear with stagger → Hover effects on cards
- **Success criteria**: Clear differentiation between products
- **Design**: Soft purple gradient, 3-column grid (stack on mobile), large cards with eyebrow text, heading, description, and "Take a look" link with visual icon/illustration

### Customer Logos Grid
- **Functionality**: Display trusted company logos in clean grid
- **Purpose**: Establish credibility through brand recognition
- **Trigger**: Scroll into view
- **Progression**: Scroll → Logos fade in → Subtle animation on view
- **Success criteria**: Logos clearly visible, professional presentation
- **Design**: Warm peach/beige gradient background

### Input/Output Layer Sections
- **Functionality**: Visual representation of data flow architecture
- **Purpose**: Communicate technical sophistication to technical stakeholders
- **Trigger**: Scroll into view
- **Progression**: Scroll → Diagram elements draw in → Connections animate
- **Success criteria**: Clear data flow visualization, technically accurate
- **Design**: 
  - Input Layer: Mint green gradient background
  - Output Layer: Mint green gradient, 50/50 split layout (left: "Explore intelligent HR", right: form with "Our team is here to help" heading, email input + "Book a demo" button), stack on mobile, clean minimal design with form validation and button hover states

### FAQ Accordion
- **Functionality**: Expandable question-answer pairs
- **Purpose**: Address common questions without cluttering interface
- **Trigger**: User clicks question
- **Progression**: Click question → Smooth expand → Answer revealed → Other items collapse
- **Success criteria**: Smooth animations, scannable questions
- **Design**: White background

### Contact Form
- **Functionality**: Submit contact information and message
- **Purpose**: Generate qualified leads
- **Trigger**: User fills form and submits
- **Progression**: Fill fields → Validate input → Click submit → Success confirmation
- **Success criteria**: Form validation works, success state clear
- **Design**: Warm peach/beige gradient background

## Edge Case Handling
- **Empty States**: If testimonials/logos not loaded, show elegant skeleton loaders
- **Long Content**: FAQ answers and features truncate gracefully on mobile
- **Slow Connections**: Progressive image loading with blur-up effect
- **Form Errors**: Inline validation with clear, helpful error messages
- **Missing Translations**: Fallback to English if German translation missing

## Design Direction
The design should evoke sophistication, intelligence, and trust - feeling cutting-edge yet enterprise-ready with a minimal interface that lets content breathe. Each section features distinct background treatments (white, soft purple, warm peach/beige, mint green) that create visual rhythm while maintaining cohesion through consistent typography and spacing.

## Color Selection
Custom palette with section-specific gradient backgrounds for visual variety and flow

- **Primary Color**: Deep space blue (oklch(0.25 0.08 250)) - Communicates intelligence, depth, and technological sophistication
- **Secondary Colors**: Cool slate (oklch(0.45 0.02 250)) for subtle backgrounds, near-white for cards
- **Accent Color**: Purple-blue (oklch(0.55 0.15 280)) - Highlights CTAs, draws eye to interactive elements, represents AI energy
- **Section Backgrounds**:
  - Hero: White with subtle gradient overlay
  - Features: Soft purple gradient (#E6D5F5 to #D8C5ED)
  - Screenshots: Warm peach/beige gradient (#F5E6D3 to #EDD5C8)
  - Testimonials: Soft purple gradient (#E6D5F5 to #D8C5ED)
  - Products: Soft purple gradient (#E6D5F5 to #D8C5ED)
  - Customers: Warm peach/beige gradient (#F5E6D3 to #EDD5C8)
  - Input Layer: Mint green gradient (#D5F5E3 to #D0F0E0)
  - Output Layer: Mint green gradient (#D5F5E3 to #D0F0E0)
  - FAQ: White
  - Contact: Warm peach/beige gradient (#F5E6D3 to #EDD5C8)
- **Foreground/Background Pairings**:
  - Background (Near White oklch(0.99 0 0)): Dark slate text (oklch(0.15 0.02 250)) - Ratio 14.2:1 ✓
  - Card (White oklch(1 0 0)): Dark slate text (oklch(0.15 0.02 250)) - Ratio 15.1:1 ✓
  - Primary (Deep blue oklch(0.25 0.08 250)): White text (oklch(0.99 0 0)) - Ratio 12.1:1 ✓
  - Accent (Purple-blue oklch(0.55 0.15 280)): White text (oklch(0.99 0 0)) - Ratio 5.8:1 ✓
  - Muted (Light slate oklch(0.92 0.01 250)): Medium slate (oklch(0.45 0.02 250)) - Ratio 4.8:1 ✓

## Font Selection
Typography should balance modern geometric clarity with professional readability, using Inter for its technical precision and excellent screen rendering

- **Typographic Hierarchy**:
  - H1 (Hero Title): Inter Bold/56px/tight (-0.02em) leading
  - H2 (Section Headers): Inter SemiBold/40px/tight (-0.01em) leading
  - H3 (Subsection): Inter SemiBold/28px/normal leading
  - Body Large (Hero subtext): Inter Regular/20px/relaxed (1.6) leading
  - Body (General text): Inter Regular/16px/relaxed (1.6) leading
  - Caption (Meta info): Inter Medium/14px/normal leading, subtle color
  - Button Text: Inter SemiBold/16px/wide (0.01em) tracking

## Animations
Animations should feel intelligent and purposeful - elements reveal themselves with subtle sophistication, creating a sense of depth and layering while maintaining performance and accessibility. Scroll-driven effects add an immersive, dynamic quality that shifts as users navigate.

- **Purposeful Meaning**: Motion mirrors AI's predictive nature - elements appear to "anticipate" user actions with subtle preparatory movements, scroll-triggered reveals feel like insights emerging
- **Hierarchy of Movement**: Hero elements (primary focus) use bold fades and scales; feature cards use sequential staggers; CTAs feature subtle hover effects; product cards lift on hover with staggered fade-in on scroll
- **Scroll-Based Effects**: Sections use opacity and transform effects tied to scroll position for depth and visual interest
- **Performance**: Animations use GPU-accelerated CSS transforms and Framer Motion's optimized scroll hooks to maintain 60fps performance

## Component Selection
- **Components**: 
  - Button (primary CTAs with glow effect using shadow utilities)
  - Card (feature boxes, testimonials with subtle hover lift)
  - Accordion (FAQ section with smooth expand/collapse)
  - Separator (section dividers)
  - Input, Textarea, Label (contact form)
  - Badge (product line tags)
  
- **Customizations**: 
  - Custom bento grid layout component for screenshots
  - Custom language toggle switch with flag icons
  - Custom animated section wrapper for scroll-triggered reveals
  - Custom testimonial carousel with auto-rotation
  - Custom diagram components for input/output layers
  
- **States**: 
  - Buttons: default (gradient background), hover (lifted with enhanced glow), active (pressed down), focus (ring with accent color)
  - Cards: default (subtle border), hover (elevated with shadow, slight scale), focus (accent border)
  - Form inputs: default (neutral border), focus (accent border with glow), error (red border), success (green border)
  - Language toggle: clear active state with accent background, inactive with muted text
  
- **Icon Selection**: 
  - Lightning bolt (early warning), Brain (AI intelligence), Shield (security), TrendUp (predictive), Users (organizational), Globe (multilingual), ChartLine (analytics), Bell (alerts)
  
- **Spacing**: 
  - Section padding: py-24 (desktop), py-16 (mobile)
  - Container max-width: max-w-7xl with px-6
  - Card gaps: gap-6 (mobile), gap-8 (desktop)
  - Element spacing: space-y-12 for major sections, space-y-4 for related content
  
- **Mobile**: 
  - Hero: Stack vertically, reduce heading to 36px, maintain full viewport height
  - Features: Single column grid on mobile, 2-col tablet, 3-col desktop
  - Bento grid: Reflow to simpler 1-2 column layout on mobile
  - Testimonials: Full-width cards, swipe gesture enabled
  - Navigation: Sticky header with hamburger menu on mobile
  - Contact form: Full-width inputs, increased touch targets (min 44px)
