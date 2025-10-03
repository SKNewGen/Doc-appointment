# Design Guidelines: Medical Appointment Booking Wizard

## Design Approach
**Selected Approach:** Design System-Based (Material Design inspired)
**Justification:** This healthcare booking wizard prioritizes clarity, accessibility, and trust over visual flair. The multi-stage form requires consistent patterns, clear progress indication, and professional aesthetics appropriate for medical services.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 210 80% 48% (Medical blue - trustworthy, professional)
- Primary Hover: 210 80% 42%
- Background: 0 0% 98% (Off-white for reduced eye strain)
- Card Background: 0 0% 100% (White for the centered wizard box)
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 45%
- Border: 220 15% 88%
- Success: 142 70% 45% (Confirmation states)
- Error: 0 70% 50% (Validation errors)

**Dark Mode:**
- Primary: 210 75% 58%
- Primary Hover: 210 75% 52%
- Background: 220 20% 12%
- Card Background: 220 18% 16%
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 70%
- Border: 220 15% 25%

### B. Typography
- **Font Families:** Inter (primary), System UI fallback
- **Headings:** 
  - Wizard Title: text-xl font-semibold (Stage titles)
  - Section Headers: text-base font-medium
- **Body:** text-sm font-normal for labels and descriptions
- **Progress Text:** text-xs font-medium for stage indicators

### C. Layout System
**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24
- **Wizard Container:** Centered box with max-w-2xl, min-h-[600px]
- **Stage Content:** p-8 for consistent internal padding
- **Form Elements:** space-y-6 for vertical rhythm
- **Button Group:** gap-4 for navigation buttons

**Container Structure:**
- Full viewport height with flex centering (min-h-screen)
- Wizard box: rounded-xl shadow-2xl with subtle border
- Responsive: Full width on mobile (p-4), max-w-2xl on desktop

### D. Component Library

**Progress Bar:**
- 6 circular indicators connected by lines
- Active: Filled primary color with number
- Completed: Primary with checkmark icon
- Pending: Gray outline with number
- Line connectors: 2px height, gray when pending, primary when completed
- Positioned at top of wizard box with mb-8

**Form Components:**
- Input Fields: h-12, rounded-lg border-2, focus:border-primary with ring
- Radio/Selection Cards: p-4 rounded-lg border-2, hover effect, selected state with primary border and light background tint
- Date Picker: Calendar interface with grid layout, current selection highlighted
- Time Slots: Grid of clickable time buttons, selected state clearly indicated
- Textarea (Reason): min-h-32 rounded-lg for multi-line input

**Doctor Selection:**
- Cards layout in grid (grid-cols-1 md:grid-cols-2)
- Each card: Doctor photo placeholder, name, specialization, availability indicator
- Selectable with primary border and background tint when active

**Navigation Buttons:**
- Previous: variant="outline" with subtle hover
- Next/Confirm: Primary filled button with hover state
- Fixed position at bottom of wizard content (pt-8 border-t)
- Responsive: Stack on mobile, side-by-side on desktop

**Confirmation Summary:**
- Two-column layout (Label: Value pairs)
- Sections with subtle dividers (border-t pt-4)
- Appointment ID prominently displayed with copy functionality
- Success message with icon and appointment reference

### E. Interactive States
- **Hover:** Subtle scale transform (scale-[1.02]) on selection cards
- **Focus:** 2px ring with primary color offset
- **Disabled:** 50% opacity with cursor-not-allowed
- **Validation:** Red border with error message below field (text-xs text-error)
- **Success:** Green checkmark icon with success message

## Stage-Specific Design

**Stage 1 (Booking Type):** Large selection cards with icons, "For Myself" prominently displayed

**Stage 2 (Appointment Type):** Two option cards side-by-side, "Initial Consultation" and "Follow-up" with descriptive subtexts

**Stage 3 (Doctor Selection):** Grid of doctor cards with avatars (use placeholder initials), names, specialties, and selection indicator

**Stage 4 (Personal Details):** Vertical form layout, field groups with labels above inputs, gender as radio buttons, age and WhatsApp with proper input types

**Stage 5 (Date & Time):** Calendar widget above, time slot grid below, reason textarea at bottom with character count

**Stage 6 (Confirmation):** Summary card with all details organized by sections, large "Confirm Booking" button, then success state showing appointment ID in highlighted box with copy button

## Accessibility & Validation
- All form fields required with visible asterisks
- Inline validation on blur/change
- Error messages appear below fields
- Navigation disabled until current stage is valid
- Keyboard navigation fully supported
- ARIA labels for progress indicators and interactive elements
- High contrast ratios maintained throughout

## Images
No hero images required. This is a utility-focused wizard application centered on the page. Use icon placeholders for doctors (circular avatars with initials) and vector icons for stage indicators and confirmation success state.