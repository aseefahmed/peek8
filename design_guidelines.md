# Design Guidelines: Docker Vulnerability Scanner SaaS Marketing Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern SaaS leaders including Linear (clean typography, bold layouts), Stripe (professional trust), GitHub (developer-focused clarity), and Datadog/Grafana (data visualization excellence). This cybersecurity product demands a sophisticated, technical aesthetic that balances approachability with professional credibility.

## Typography System

**Font Families**:
- Primary: Inter (headings, UI elements, data) - via Google Fonts
- Monospace: JetBrains Mono (code snippets, CVE identifiers, technical data)

**Hierarchy**:
- Hero headline: text-6xl md:text-7xl lg:text-8xl, font-bold, tracking-tight
- Section headlines: text-4xl md:text-5xl, font-bold
- Feature titles: text-2xl md:text-3xl, font-semibold
- Body text: text-base md:text-lg, leading-relaxed
- Technical labels: text-sm, font-mono, uppercase tracking-wide
- Data/metrics: text-5xl md:text-6xl, font-bold, tabular-nums

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 md:py-32
- Component spacing: space-y-8 md:space-y-12
- Card padding: p-6 md:p-8
- Grid gaps: gap-6 md:gap-8

**Container Strategy**:
- Full-width sections with inner max-w-7xl mx-auto px-6
- Content-focused areas: max-w-6xl
- Dashboard previews: Full-width with subtle constraining

## Page Structure (7 Sections)

### 1. Hero Section (80vh minimum)
- Split layout: Left 50% content, Right 50% visual
- Left: Headline + subheadline + dual CTAs (primary + secondary "View Demo")
- Right: Animated terminal window showing live vulnerability scan or dashboard preview screenshot
- Trust indicators below CTAs: "Trusted by 5,000+ DevOps teams" + logo strip (GitHub, GitLab, Docker icons)
- Background: Subtle grid pattern with gradient overlay

### 2. Interactive Demo Section
- Full-width container with max-w-7xl inner
- Tabbed interface showing different scan result views: Overview | Vulnerabilities | Compliance | History
- Mock vulnerability table with sortable columns: CVE ID, Severity, Package, Version, Fix Available
- Severity badges: Critical/High/Medium/Low with distinct visual treatments
- Metrics row above table: Total Vulnerabilities, Critical Issues, Fix Rate, Security Score
- Each metric in individual card with large number + label + trend indicator

### 3. Features Grid (3-Column Desktop, 1-Column Mobile)
Six key features with icon + title + description:
- Real-Time Scanning: Instant detection on image push
- CVE Database: 200,000+ known vulnerabilities tracked
- Compliance Reports: SOC2, PCI-DSS, HIPAA ready
- CI/CD Integration: GitHub Actions, GitLab CI, Jenkins plugins
- Priority Remediation: AI-powered fix recommendations
- Team Collaboration: Share findings, assign tasks, track progress

Each card: p-8, hover lift effect, icon at top (Heroicons via CDN)

### 4. Visual Dashboard Preview
- Large screenshot/mockup of actual dashboard interface
- Overlay callouts highlighting key features (positioned absolutely with leader lines)
- Side-by-side comparison: Before/After security scores
- Container: Full-width section with image max-w-6xl

### 5. Statistics Section (4-Column Grid)
Large impactful numbers with context:
- "10M+ Images Scanned"
- "99.9% Accuracy Rate"
- "15min Average Scan Time"
- "24/7 Monitoring"

Each stat: Centered, large number above small label, minimal card treatment

### 6. Pricing Tiers (3-Column Desktop)
Three plans: Starter, Professional, Enterprise
- Card-based layout with featured plan (Professional) elevated/highlighted
- Price at top: Large number + "/month" small text + billing period toggle
- Feature list with checkmarks (Heroicons check-circle)
- CTA button at bottom of each card
- "Or contact sales for custom enterprise solutions" below grid

### 7. Final CTA Section
- Centered content with max-w-3xl
- Bold headline: "Secure Your Containers Today"
- Supporting text emphasizing ease of setup
- Dual CTAs: "Start Free Trial" (primary) + "Schedule Demo" (secondary)
- Below CTAs: "No credit card required • 14-day free trial • Cancel anytime"

## Component Library

### Navigation
- Fixed header with backdrop blur (sticky top-0)
- Logo left, nav items center (Features, Pricing, Docs, Blog), CTAs right
- Mobile: Hamburger menu with slide-out drawer

### Buttons
- Primary: Prominent with subtle shadow, px-8 py-4
- Secondary: Outlined with border
- Blur backgrounds when over images: backdrop-blur-sm bg-white/10
- All buttons: rounded-lg, font-semibold, transition-all

### Cards
- Vulnerability cards: border, rounded-lg, p-6, hover:shadow-lg transition
- Feature cards: Similar treatment with icon positioning
- Pricing cards: Extra padding (p-8), border emphasis on featured tier

### Severity Badges
- Pill shape: px-3 py-1, rounded-full, text-xs font-bold uppercase
- Distinct styling for Critical/High/Medium/Low (don't specify colors)

### Data Tables
- Clean borders, zebra striping on rows
- Sortable headers with caret icons
- Monospace font for technical identifiers (CVE IDs, versions)
- Responsive: Stack columns on mobile with row-based layout

### Footer
- Three-column layout: Product links, Resources, Company
- Newsletter signup form: inline with input + button
- Social icons (GitHub, Twitter, LinkedIn) via Font Awesome
- Bottom row: Copyright + legal links

## Images

**Large Hero Image**: No - using animated terminal/dashboard preview instead
**Product Screenshots**: Yes - 2 required
1. Dashboard preview in Section 4: Full dashboard interface showing vulnerability analytics
2. Demo section (Section 2): Scan results table interface

**Image Descriptions**:
- Dashboard: Modern analytics interface with graphs showing vulnerability trends over time, severity distribution pie chart, recent scan list, and key metrics in card format
- Scan Results: Table view displaying vulnerabilities with columns for CVE ID, severity badges, affected packages, and remediation status

## Accessibility

- All interactive elements: min touch target 44x44px
- Form inputs: Consistent border, focus:ring treatment
- Semantic HTML: proper heading hierarchy, nav, main, section tags
- Alt text for all product screenshots describing functionality
- Keyboard navigation: visible focus indicators throughout

## Animations (Minimal)

- Scroll-triggered fade-ins for section entries: opacity + translateY
- Hover states on cards: transform scale(1.02) + shadow enhancement
- Tab switching in demo section: Simple fade transition
- Metric counters: Count-up animation on viewport enter (use Intersection Observer)
- **No** parallax, no complex scroll-jacking, no distracting motion