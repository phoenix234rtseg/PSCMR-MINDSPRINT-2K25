# TriFusion Design Guidelines

## Design Approach
Medical/healthcare application requiring trust, clarity, and accessibility. Reference: Zocdoc, MyChart, and Headspace for clean health UI patterns. Focus on professional credibility while maintaining approachability.

## Core Design Principles
- **Medical Trust**: Professional yet friendly aesthetic that builds confidence
- **Data Clarity**: Clear visual hierarchy for health data interpretation
- **Accessible Design**: High contrast ratios, readable type sizes, clear status indicators

## Typography
- **Primary Font**: Inter or DM Sans via Google Fonts
- **Headings**: 
  - H1: text-4xl/text-5xl, font-bold
  - H2: text-3xl, font-semibold
  - H3: text-xl, font-medium
- **Body**: text-base, leading-relaxed for medical content readability
- **Data/Results**: text-lg for key findings, text-sm for supporting details

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Container: max-w-7xl with px-6

## Color Strategy (User Specified: White + Blue/Green)
While specific colors are defined later, establish semantic usage:
- Primary actions and trust indicators: Blue tones
- Success/normal health indicators: Green tones
- Warning/abnormal indicators: Amber/orange tones
- Critical/high risk: Red tones (minimal use)
- Backgrounds: White/light gray hierarchy
- Status badges: Color-coded with icons

## Component Library

### Cards
- Rounded corners: rounded-xl
- Subtle shadow: shadow-md with hover:shadow-lg transition
- White background with border
- Padding: p-6 to p-8
- Consistent internal spacing

### Buttons
- Primary: Large, rounded-lg, shadow-sm
- Secondary: Outlined variant for less critical actions
- Upload buttons: Dashed border style for drag-drop areas
- Icon + text combinations for clarity

### Upload Components
- Large drop zones with dashed borders
- Icon + instructional text ("Drag & drop or click to upload")
- File type indicators (PDF, JPG, PNG icons)
- Preview thumbnails after upload
- Clear file size limits displayed

### Status Indicators
- Health metrics badges: Pills/rounded badges with icons
- Color coding: Green (Normal), Amber (Review), Red (High/Low)
- Icon library: Heroicons for consistency
- Always pair color with icon/text for accessibility

### Data Display
- Results cards with clear visual separation
- Metric cards: Large number + label + trend indicator
- Explanation sections: Expandable/collapsible for detailed info
- List views with clear dividers and hover states

## Page-Specific Guidelines

### Home Page
- **Hero Section**: Clean, centered layout (not full-height)
  - H1 title with tagline
  - Two prominent CTA buttons (side-by-side on desktop, stacked mobile)
  - Subtle medical-themed illustration or abstract health imagery
  - Height: 60vh to 70vh
- **Feature Cards**: 3-column grid (1 col mobile, 3 col desktop)
  - Icon at top (large, 48px-64px)
  - Feature name
  - 2-3 sentence description
  - "Learn more" link
  - Equal height cards with consistent internal structure

### Lab Report Interpreter Page
- **Upload Section**: Prominent, centered drop zone
  - Large upload area with icon
  - Supported formats clearly shown
  - Preview grid after upload (thumbnail + filename)
- **Fields Preview**: Table or card grid layout
  - Field name, extracted value, reference range
  - Visual indicators for missing data
- **Results Section**: 
  - Stacked metric cards
  - Each shows: Value, Normal range, Status badge, Explanation
  - Lifestyle suggestions in separate expandable section
  - Clear visual hierarchy: Critical findings first

### Medical Image Tagging Page
- **Upload + Preview**: Two-column layout (desktop)
  - Left: Upload zone
  - Right: Image preview with zoom capability
  - Mobile: Stacked vertically
- **Results Display**:
  - Tags as badges below/beside image
  - Overlay indicators on image (subtle highlights)
  - Non-diagnostic notes in clear, distinct cards
  - Disclaimer text: Small, italic, bottom of results

### Dashboard Page
- **History Sections**: Two tabs or side-by-side sections
  - "Lab Reports" and "Tagged Images"
  - Recent first chronological order
- **History Cards**: 
  - Thumbnail/icon + Date + Summary
  - Status indicator
  - "View details" link
  - 2-column grid (desktop), 1-column (mobile)
  - Pagination for long lists

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation: Hamburger menu on mobile, full nav on desktop
- Cards: Stack on mobile, grid on tablet/desktop
- Upload areas: Full-width on mobile, constrained on desktop

## Animations
- Subtle fade-ins for page loads (duration-300)
- Smooth transitions on hover states (transition-all duration-200)
- Loading spinners for file processing
- Success animations for completed analyses (checkmark animation)
- Avoid excessive motion - keep professional

## Navigation
- Header: Logo left, nav links center/right, "Dashboard" CTA right
- Sticky header on scroll
- Clear active state for current page
- Mobile: Slide-in drawer navigation

## Accessibility
- High contrast text (WCAG AA minimum)
- Color + icon + text for all status indicators
- Focus states on all interactive elements
- Alt text for all images
- Form labels and ARIA attributes
- Keyboard navigation support

## Images
- **Home Hero**: Abstract medical/health imagery (molecules, heartbeat visualization, or clean medical equipment) - 1920x800px, centered, with text overlay
- **Feature Card Icons**: Simple line icons for Lab, Image, and Symptom features
- **Upload Placeholders**: Document and image icons
- **Dashboard**: Small thumbnails for history items