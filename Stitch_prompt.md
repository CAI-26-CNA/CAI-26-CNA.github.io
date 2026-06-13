# Personal Website Prototype - Stitch Prompt

## Project Overview
Create a modern, professional personal portfolio website wireframe with a **Linear/Vercel-inspired dark theme**. The design should emphasize technical sophistication, ambient depth, and precision micro-interactions. This is a showcase for a full-stack developer with expertise in machine learning, frontend, and backend development.

**Important**: Do NOT include any photos, avatars, or portrait images. Use placeholder shapes (circles, squares) or icon representations instead.

---

## Design System Requirements

### Visual Style
- **Theme**: Deep space aesthetic with ambient lighting
- **Background**: Near-black (#050506) with layered gradients and floating animated blobs
- **Accent Color**: Indigo (#5E6AD2) for interactive elements and glows
- **Typography**: Clean sans-serif (Inter/Geist), gradient text treatments for headlines
- **Borders**: Subtle (6-10% white opacity), nearly invisible hairlines
- **Shadows**: Multi-layer depth system (border highlight + soft diffuse + ambient glow)
- **Interactions**: Precision micro-animations (200-300ms, expo-out easing, max 8px movement)

### Component Styling
- **Cards**: Glass morphism effect with `bg-white/[0.05]`, rounded-2xl, subtle border glow
- **Buttons**: Primary (solid accent with glow), Secondary (ghost with subtle fill)
- **Hover States**: Minimal lift (4-8px), increased glow, border brightening
- **Grid Layouts**: Asymmetric bento grids (NOT uniform), varying card sizes
- **Spacing**: Generous padding (py-24 to py-32 for sections)

---

## Website Structure

### 1. Navigation Bar (Sticky Header)
**Location**: Top of page, fixed/sticky

**Components**:
- Logo/Brand name (left side)
- Navigation Links (center/right):
  - Home
  - Projects Entry
  - Long-term Planning
  - About Me
  - Blog/Articles
- CTA Button: "Contact Me" (accent color with glow effect)
- Theme toggle (optional, already dark-themed)

**Style**: 
- Semi-transparent background with backdrop blur
- Subtle bottom border (white/[0.06])
- Smooth scroll-triggered appearance

---

### 2. Hero Section
**Layout**: Full viewport height, centered content

**Content**:
- Main Headline (Display size, gradient text):
  - "Full-Stack Developer & ML Engineer"
  - Or personalized tagline
- Subheadline (Body large, muted color):
  - Brief introduction (1-2 sentences)
  - Example: "Building intelligent systems from frontend to backend, with a focus on machine learning innovation"
- Primary CTA: "View Projects" (accent button with glow)
- Secondary CTA: "Download Resume" (ghost button)

**Visual Elements**:
- Large animated gradient blobs in background (floating animation)
- Subtle grid overlay
- Mouse-tracking spotlight effect on hero container

**NO portrait photo** - Use geometric shapes or abstract tech illustration placeholder

---

### 3. Tech Stack Showcase Section
**Layout**: Bento grid (asymmetric, 6-column base)

**Content**: Display technical expertise areas in interactive cards

**Cards** (varying sizes in grid):

#### A. Machine Learning Card (Large, col-span-4, row-span-2)
- Title: "Machine Learning & AI"
- Icon representation (no photos)
- Key technologies as badges:
  - Python
  - TensorFlow/PyTorch
  - Data Science Libraries
  - Model Deployment
- Brief description of ML capabilities
- Hover: Spotlight effect, slight lift

#### B. Frontend Development (Medium, col-span-3)
- Title: "Frontend Engineering"
- Technologies:
  - React / Vue / Next.js
  - TypeScript
  - Modern CSS / Tailwind
  - Responsive Design
- Icon: Code brackets or component tree
- Glass card style with gradient border on hover

#### C. Backend Development (Medium, col-span-3)
- Title: "Backend Architecture"
- Technologies:
  - Node.js / Python
  - Flask / Django
  - RESTful APIs
  - Database Design
- Icon: Server or API symbol
- Matching card style

#### D. Mobile/Cross-Platform (Small, col-span-2)
- Title: "Mobile Development"
- Technologies badges
- Compact card style

#### E. DevOps/Tools (Small, col-span-2)
- Title: "DevOps & Tools"
- Git, Docker, CI/CD
- Cloud platforms (AWS/Azure)
- Compact card style

**Grid Behavior**:
- Desktop: Full asymmetric bento layout
- Tablet: 2-3 column adjusted grid
- Mobile: Stacked single column

---

### 4. Featured Projects Section
**Layout**: Horizontal scrollable cards or grid layout

**Section Header**:
- "Featured Projects" (H1, gradient text)
- Optional filter tabs: "All" | "Machine Learning" | "Web Apps" | "Open Source"

**Project Cards** (3-6 visible):

Each card contains:
- Project thumbnail (use abstract mockup shapes, code window mockups, or dashboard wireframes - NO photos)
- Project title (H3)
- Brief description (2-3 lines)
- Technology tags (small badges with rounded-full borders)
- CTA: "View Details" or "Live Demo" link
- GitHub icon link (if applicable)

**Card Style**:
- Elevated glass effect
- Hover: Lifts with increased shadow and accent glow
- Mouse-tracking spotlight effect

**Example Projects** (placeholder names):
- "AI-Powered Document Analyzer"
- "Real-time Collaboration Platform"
- "Predictive Analytics Dashboard"
- "E-commerce Recommendation Engine"

---

### 5. Skills & Expertise Section
**Layout**: Multi-column list or skill matrix

**Categories**:

#### Programming Languages
- Python (proficiency indicator: bar or percentage)
- JavaScript/TypeScript
- HTML/CSS
- SQL
- [Other languages]

#### Frameworks & Libraries
- React, Vue, Next.js
- Flask, Django, FastAPI
- TensorFlow, PyTorch
- Node.js, Express

#### Tools & Platforms
- Git, Docker, Kubernetes
- AWS, Azure, GCP
- Figma, Adobe XD
- CI/CD pipelines

**Visual Style**:
- Skills displayed as progress bars with glowing accent fills
- Or badge grid with hover effects
- Avoid generic "skill cloud" - use structured layout

---

### 6. Work Experience / Timeline Section (Optional)
**Layout**: Vertical timeline or card list

**Content**:
- Position title
- Company name (or "Freelance", "Personal Projects")
- Date range
- Brief achievements (3-4 bullet points max)
- Technology tags

**Visual**:
- Timeline connector line with accent gradient
- Each entry in glass card
- Staggered entrance animation on scroll

---

### 7. About Me Section
**Layout**: 2-column (text + visual element)

**Left Column - Text Content**:
- Section title: "About Me" (H1)
- 2-3 paragraphs introducing:
  - Background and passion
  - Current focus areas
  - Career goals or philosophy
- Personal interests (brief mention)
- CTA: "Let's Connect" button

**Right Column - Visual Element**:
- **NO portrait photo**
- Instead use:
  - Abstract geometric composition
  - Code editor mockup
  - Workspace illustration (desk, laptop outline, coffee mug - simplified)
  - Or terminal window with animated code snippets

**Style**:
- Text in muted foreground color
- Important phrases can have accent gradient underline
- Visual element has subtle parallax on scroll

---

### 8. Blog / Latest Articles Section (Optional)
**Layout**: 3-column grid or list

**Content**: Recent blog posts or articles

Each article card:
- Category label (small, uppercase, monospace)
- Article title (H3)
- Publication date
- Short excerpt (2 lines)
- "Read More" link
- Estimated read time (e.g., "5 min read")

**Style**:
- Minimalist card design
- Hover: Border glow and slight lift
- Responsive: Stacks on mobile

---

### 9. Long-term Planning / Vision Section
**Layout**: Statement card or timeline visualization

**Content**:
- Section title: "Vision & Goals"
- Timeline or roadmap showing:
  - Current focus
  - 1-year goals
  - 3-year vision
  - Long-term aspirations
- Each milestone in separate card with icon

**Visual Style**:
- Horizontal timeline with progress indicator
- Accent gradient connecting line
- Glass cards for each goal
- Icons representing different stages

---

### 10. Contact / CTA Section
**Layout**: Centered, full-width container

**Content**:
- Large headline: "Let's Build Something Together"
- Subheadline: Brief call-to-action message
- Contact options:
  - Email (with copy button)
  - LinkedIn link
  - GitHub link
  - Twitter/X (optional)
- Optional: Contact form (Name, Email, Message fields)
- Primary CTA button: "Send Message" or "Get in Touch"

**Style**:
- Accent gradient background with heavy blur
- White/light text
- Social icons with hover glow effects
- Form inputs with focus states and accent rings

---

### 11. Footer (Trinity Element)
**Layout**: 3-column grid (desktop) or stacked (mobile)

**Column 1 - Brand**:
- Logo/Name
- Brief tagline
- Copyright notice

**Column 2 - Quick Links**:
- Navigation shortcuts
- Privacy Policy
- Terms of Service (if applicable)

**Column 3 - Social & Resources**:
- Social media icons
- RSS feed (if blog exists)
- "Back to Top" link

**Style**:
- Deep background (#020203)
- Subtle top border with gradient line
- Muted text colors
- Icon links with hover glow

---

## Responsive Behavior

### Desktop (1024px+)
- Full asymmetric bento grids
- Multi-column layouts
- Inline navigation
- Mouse-tracking effects active
- Parallax and scroll animations

### Tablet (768px - 1023px)
- Adjusted grid columns (2-3 cols)
- Reduced section padding
- Maintained card interactions
- Simplified animations

### Mobile (< 768px)
- Single column stacking
- Hamburger navigation menu with animated dropdown
- Full-width cards
- Touch-optimized interactions
- Reduced motion (respect user preferences)
- Compact typography scale

---

## Interactive Features

### Micro-Interactions
- Button hover: Scale 1.02, increased glow, 200ms transition
- Card hover: Lift 6px, border brightens, shadow deepens
- Link hover: Underline slide-in effect with accent gradient
- Input focus: Accent border with glow ring
- Smooth scroll to sections on nav click

### Animations
- Hero content: Fade-up entrance (600ms, staggered)
- Section reveals: Fade + scale-in on scroll (intersection observer)
- Background blobs: Slow floating animation (8-10s loop)
- Gradient text: Subtle shimmer animation
- Timeline: Progressive reveal on scroll

### Mouse Tracking (Desktop Only)
- Hero section: Large spotlight follows cursor
- Project cards: Individual spotlights per card
- Accent glow intensity increases near cursor

---

## Content Placeholders

### Text Content
- Use "Lorem ipsum" or tech-relevant placeholder text
- Maintain realistic content length (not too short/long)

### Visual Placeholders
- **NO photos or portraits**
- Use:
  - Geometric shapes (circles, squares, rounded rectangles)
  - Code editor mockups with syntax highlighting suggestions
  - Dashboard/interface wireframes
  - Terminal windows
  - Abstract tech illustrations
  - Icon representations (Font Awesome or Lucide style)

### Data Visualizations (if needed)
- Simple bar charts for skills
- Timeline connectors
- Progress indicators
- Grid patterns

---

## Accessibility Notes
- Maintain WCAG AA contrast ratios
- Focus states always visible (accent ring)
- Keyboard navigation support
- Aria labels for icon-only buttons
- Skip-to-content link
- Respect `prefers-reduced-motion`

---

## Design Priorities

1. **Depth & Atmosphere**: Layered lighting, floating blobs, multi-layer shadows
2. **Precision**: Exact spacing, perfect alignment, refined micro-interactions
3. **Sophistication**: This is a senior developer portfolio - avoid playful/casual aesthetics
4. **Performance Feel**: Instant feedback, smooth animations, native app-like quality
5. **Asymmetric Composition**: Avoid rigid uniformity - vary card sizes, create visual rhythm
6. **White Space**: Generous breathing room between sections and elements

---

## Technical Stack Representation

Ensure the wireframe clearly showcases these technical areas:
- **Machine Learning / AI**: Prominent feature with dedicated section
- **Frontend**: React/Vue expertise, modern CSS, responsive design
- **Backend**: Python (Flask/Django), Node.js, API design
- **Full-Stack Integration**: Show seamless connection between frontend and backend
- **DevOps**: Deployment, CI/CD, cloud platforms

---

## Stitch-Specific Instructions

- Generate **desktop wireframe first** at 1440px width
- Use **dark mode palette** as default
- Apply the **Linear/Vercel aesthetic** - deep blacks, soft glows, minimal borders
- Emphasize **glass morphism** and **ambient lighting** in cards
- Keep typography **crisp and readable** with proper hierarchy
- Show **interactive states** for key elements (normal vs hover)
- Include **annotation labels** for complex interactions if needed
- Export as **high-fidelity wireframe** with realistic styling (not sketch-style)

---

## Output Format
- Main page wireframe (single scrollable artboard)
- Optional: Separate frames for mobile responsive view
- Optional: Component detail views for complex interactions

---

**End of Prompt**
