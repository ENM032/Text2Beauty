# TextFlow - UI/UX Design Specification

## Design Philosophy

TextFlow embraces a **"Clean Transformation"** design philosophy:
- **Minimalist Interface**: Remove visual clutter to focus on text transformation
- **Instant Feedback**: Real-time preview shows immediate results
- **Effortless Interaction**: One-click actions for common tasks
- **Visual Hierarchy**: Clear distinction between input, controls, and output
- **Accessibility First**: Designed for all users, including those with disabilities

## Color Palette

### Primary Colors
- **Primary Blue**: `#2563eb` - Action buttons, links, active states
- **Primary Blue Light**: `#3b82f6` - Hover states, secondary actions
- **Primary Blue Dark**: `#1d4ed8` - Pressed states, emphasis

### Neutral Colors
- **Background**: `#ffffff` - Main background
- **Surface**: `#f8fafc` - Card backgrounds, input areas
- **Border**: `#e2e8f0` - Dividers, input borders
- **Text Primary**: `#1e293b` - Main text content
- **Text Secondary**: `#64748b` - Helper text, labels
- **Text Muted**: `#94a3b8` - Placeholders, disabled text

### Semantic Colors
- **Success**: `#10b981` - Successful operations, confirmations
- **Warning**: `#f59e0b` - Character limits, cautions
- **Error**: `#ef4444` - Error states, validation failures
- **Info**: `#06b6d4` - Tips, information messages

## Typography

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```

### Font Sizes & Weights
- **Heading 1**: 32px, font-weight: 700 (Page titles)
- **Heading 2**: 24px, font-weight: 600 (Section headers)
- **Heading 3**: 20px, font-weight: 600 (Subsection headers)
- **Body Large**: 18px, font-weight: 400 (Important body text)
- **Body**: 16px, font-weight: 400 (Default body text)
- **Body Small**: 14px, font-weight: 400 (Helper text, labels)
- **Caption**: 12px, font-weight: 500 (Captions, metadata)

### Line Heights
- **Headings**: 1.2
- **Body text**: 1.6
- **Code/Monospace**: 1.4

## Component Specifications

### Buttons

#### Primary Button
```css
background: #2563eb;
color: #ffffff;
padding: 12px 24px;
border-radius: 8px;
font-weight: 500;
transition: all 0.2s ease;

/* Hover */
background: #3b82f6;
transform: translateY(-1px);
box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);

/* Active */
background: #1d4ed8;
transform: translateY(0);
```

#### Secondary Button
```css
background: #f8fafc;
color: #1e293b;
border: 1px solid #e2e8f0;
padding: 12px 24px;
border-radius: 8px;
font-weight: 500;

/* Hover */
background: #f1f5f9;
border-color: #cbd5e1;
```

### Input Areas

#### Text Input/Textarea
```css
background: #ffffff;
border: 2px solid #e2e8f0;
border-radius: 12px;
padding: 16px;
font-size: 16px;
line-height: 1.6;
transition: border-color 0.2s ease;

/* Focus */
border-color: #2563eb;
box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
outline: none;

/* Error */
border-color: #ef4444;
box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
```

### Cards
```css
background: #ffffff;
border: 1px solid #e2e8f0;
border-radius: 16px;
padding: 24px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
transition: box-shadow 0.2s ease;

/* Hover */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
```

## Layout Specifications

### Grid System
- **Container Max Width**: 1200px
- **Breakpoints**:
  - Mobile: 320px - 767px
  - Tablet: 768px - 1023px
  - Desktop: 1024px+

### Spacing Scale
```css
/* Tailwind-inspired spacing */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
```

## Page Layouts

### Main Editor Page Layout

#### Desktop (1024px+)
```
┌─────────────────────────────────────────────────────────┐
│                    Header (80px)                       │
├─────────────────────────────────────────────────────────┤
│  Input Panel (50%)     │     Preview Panel (50%)       │
│                        │                               │
│  ┌─────────────────┐   │   ┌─────────────────────────┐ │
│  │                 │   │   │                         │ │
│  │   Text Input    │   │   │    Formatted Output     │ │
│  │   (min 400px)   │   │   │                         │ │
│  │                 │   │   │                         │ │
│  └─────────────────┘   │   └─────────────────────────┘ │
│                        │                               │
│  ┌─────────────────┐   │   ┌─────────────────────────┐ │
│  │ Format Controls │   │   │   Action Buttons        │ │
│  └─────────────────┘   │   └─────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

#### Mobile (320px - 767px)
```
┌─────────────────────────────┐
│        Header (60px)        │
├─────────────────────────────┤
│     Tab Navigation          │
├─────────────────────────────┤
│                             │
│    Active Tab Content       │
│   (Input OR Preview)        │
│                             │
│  ┌─────────────────────────┐ │
│  │                         │ │
│  │      Content Area       │ │
│  │                         │ │
│  └─────────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │    Action Buttons       │ │
│  └─────────────────────────┘ │
└─────────────────────────────┘
```

## Interactive Elements

### Animations

#### Button Hover
```css
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transform: translateY(-1px);
```

#### Loading States
```css
/* Skeleton loading for text processing */
@keyframes skeleton {
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: skeleton 1.5s infinite;
}
```

#### Text Processing Indicator
```css
/* Pulsing dot animation */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.processing {
  animation: pulse 2s infinite;
}
```

### Micro-interactions

1. **Copy Success**: Brief green checkmark animation
2. **Character Count**: Color changes as limit approaches
3. **Format Toggle**: Smooth slide animation
4. **Text Processing**: Subtle loading indicator
5. **Error States**: Gentle shake animation

## Accessibility Features

### ARIA Labels
```html
<!-- Text input area -->
<textarea 
  aria-label="Enter your text to format"
  aria-describedby="char-count help-text"
  role="textbox"
>

<!-- Format controls -->
<button 
  aria-label="Toggle paragraph spacing"
  aria-pressed="false"
  role="switch"
>

<!-- Preview area -->
<div 
  aria-label="Formatted text preview"
  aria-live="polite"
  role="region"
>
```

### Keyboard Navigation
- **Tab Order**: Input → Controls → Actions → Preview
- **Shortcuts**: 
  - `Ctrl/Cmd + Enter`: Process text
  - `Ctrl/Cmd + C`: Copy formatted text
  - `Escape`: Clear input

### Focus Management
```css
/* Custom focus styles */
.focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Remove default focus for mouse users */
.focus:not(.focus-visible) {
  outline: none;
}
```

## Error States & Feedback

### Error Messages
```css
.error-message {
  color: #ef4444;
  font-size: 14px;
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.error-icon {
  width: 16px;
  height: 16px;
  fill: currentColor;
}
```

### Success States
```css
.success-message {
  color: #10b981;
  font-size: 14px;
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
```

### Loading States
- **Text Processing**: Skeleton animation in preview area
- **Copy Action**: Brief loading spinner on button
- **File Download**: Progress indicator if applicable

## Performance Considerations

### Optimization Strategies
1. **Lazy Loading**: Non-critical components load after initial render
2. **Debounced Processing**: 300ms delay for real-time preview
3. **Virtual Scrolling**: For very long text outputs
4. **Image Optimization**: SVG icons, optimized assets
5. **CSS Optimization**: Critical CSS inlined, non-critical deferred

### Responsive Images
```html
<!-- Logo with multiple sizes -->
<img 
  src="/logo-32.png" 
  srcset="/logo-32.png 1x, /logo-64.png 2x"
  alt="TextFlow Logo"
  width="32" 
  height="32"
>
```

This design specification ensures TextFlow delivers a polished, accessible, and performant user experience across all devices and user capabilities.

