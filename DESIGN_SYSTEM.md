# 🎨 Carreta SaaS - Design System Documentation

## 📋 **Overview**

This design system provides a comprehensive foundation for consistent, accessible, and maintainable UI development across the Carreta SaaS platform. Built with TypeScript, React, Tailwind CSS, and CSS custom properties for maximum flexibility and developer experience.

---

## 🎨 **Design Tokens**

### **Color System**

#### **Brand Colors**
```css
--brand-primary: #16a34a    /* Green-600 - Primary actions */
--brand-secondary: #2563eb  /* Blue-600 - Secondary actions */
--brand-accent: #7c3aed     /* Purple-600 - Accent elements */
```

#### **Semantic Colors**
```css
--semantic-success: #16a34a  /* Success states */
--semantic-warning: #d97706  /* Warning states */
--semantic-error: #dc2626    /* Error states */
--semantic-info: #2563eb     /* Informational states */
```

#### **Neutral Colors**
```css
--foreground: #111827       /* Primary text */
--muted-foreground: #6b7280 /* Secondary text */
--border: #e5e7eb          /* Borders */
--background: #ffffff       /* Background */
```

### **Typography Scale**

```css
/* Body Text */
--font-body-sm: 0.75rem     /* 12px - Labels, metadata */
--font-body-md: 0.875rem    /* 14px - Secondary text */
--font-body-lg: 1rem        /* 16px - Primary body text */

/* Headings */
--font-heading-sm: 1.125rem /* 18px - Component titles */
--font-heading-md: 1.25rem  /* 20px - Section titles */
--font-heading-lg: 1.5rem   /* 24px - Page sections */
--font-heading-xl: 1.875rem /* 30px - Page titles */

/* Display */
--font-display-sm: 2.25rem  /* 36px - Hero text */
--font-display-md: 3rem     /* 48px - Brand titles */
```

#### **Typography Usage**
```tsx
<h1 className="text-display-md">Brand Title</h1>
<h2 className="text-heading-xl">Page Title</h2>
<h3 className="text-heading-lg">Section Title</h3>
<h4 className="text-heading-md">Component Title</h4>
<p className="text-body-lg">Primary body text</p>
<small className="text-body-sm">Metadata, labels</small>
```

### **Spacing Scale (8px Grid)**

```css
--spacing-xs: 0.25rem    /* 4px */
--spacing-sm: 0.5rem     /* 8px */
--spacing-md: 1rem       /* 16px */
--spacing-lg: 1.5rem     /* 24px */
--spacing-xl: 2rem       /* 32px */
--spacing-2xl: 3rem      /* 48px */
--spacing-3xl: 4rem      /* 64px */
--spacing-4xl: 5rem      /* 80px */
--spacing-5xl: 6rem      /* 96px */
```

#### **Spacing Usage**
```tsx
<div className="p-md">      {/* 16px padding */}
<div className="m-lg">      {/* 24px margin */}
<div className="space-y-xl"> {/* 32px vertical spacing */}
```

### **Border Radius Scale**

```css
--radius-sm: 0.375rem    /* 6px - Small elements */
--radius-md: 0.5rem      /* 8px - Default radius */
--radius-lg: 0.75rem     /* 12px - Cards, buttons */
--radius-xl: 1rem        /* 16px - Large cards */
--radius-2xl: 1.5rem     /* 24px - Hero elements */
```

### **Shadow Scale**

```css
--shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.03)      /* Subtle shadow */
--shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.05)      /* Small shadow */
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.07)   /* Medium shadow */
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.08) /* Large shadow */
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1)  /* Extra large */
```

### **Animation Tokens**

```css
/* Duration */
--duration-fast: 150ms     /* Quick interactions */
--duration-normal: 200ms   /* Standard transitions */
--duration-slow: 300ms     /* Deliberate animations */
--duration-slower: 500ms   /* Complex animations */

/* Easing */
--ease-in: cubic-bezier(0.4, 0, 1, 1)          /* Accelerating */
--ease-out: cubic-bezier(0, 0, 0.2, 1)         /* Decelerating */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)    /* Smooth */
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55) /* Playful */
```

---

## 🧩 **Component Library**

### **Button Component**

#### **Variants**
```tsx
<Button variant="primary">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="destructive">Destructive Action</Button>
```

#### **Sizes**
```tsx
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
```

#### **Full API**
```tsx
interface ButtonProps {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'default' | 'lg' | 'xl' | 'icon'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  children: React.ReactNode
}
```

### **MetricCard Component**

```tsx
interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ReactNode | string
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'yellow' | 'red'
  description?: string
  trend?: { value: number; direction: 'up' | 'down' }
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

// Usage
<MetricCard
  title="Active Users"
  value={1234}
  icon="👥"
  color="blue"
  trend={{ value: 12, direction: 'up' }}
  description="Last 30 days"
/>
```

### **FormField Component**

```tsx
interface FormFieldProps {
  label: string
  children: React.ReactNode
  error?: string
  helper?: string
  required?: boolean
  className?: string
  id?: string
}

// Usage
<FormField
  label="Email Address"
  required
  error={errors.email}
  helper="We'll never share your email"
>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email"
  />
</FormField>
```

### **LoadingSpinner Component**

```tsx
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'white' | 'gray'
  text?: string
  className?: string
}

// Usage
<LoadingSpinner size="lg" text="Loading data..." />
<LoadingSpinner size="sm" color="white" />
```

### **EmptyState Component**

```tsx
interface EmptyStateProps {
  icon: React.ReactNode | string
  title: string
  description: string
  action?: {
    text: string
    onClick: () => void
    variant?: ButtonVariant
  }
  size?: 'sm' | 'md' | 'lg'
}

// Usage
<EmptyState
  icon="📝"
  title="No items found"
  description="Create your first item to get started"
  action={{
    text: "Create Item",
    onClick: handleCreate
  }}
/>
```

### **Breadcrumbs Component**

```tsx
interface BreadcrumbItem {
  label: string
  href?: string
  onClick?: () => void
  icon?: React.ReactNode
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
  separator?: React.ReactNode
}

// Usage
<Breadcrumbs
  items={[
    { label: 'Home', onClick: () => navigate('/'), icon: '🏠' },
    { label: 'Products', onClick: () => navigate('/products') },
    { label: 'Product Details' }
  ]}
/>
```

---

## 🎨 **Usage Guidelines**

### **Color Usage**

#### **Primary Colors**
- **Brand Primary (Green)**: Main CTAs, primary actions, success states
- **Brand Secondary (Blue)**: Secondary actions, information, links
- **Brand Accent (Purple)**: Highlights, special features, badges

#### **Semantic Colors**
- **Success**: Confirmations, completed states, positive feedback
- **Warning**: Cautions, pending states, attention needed
- **Error**: Errors, destructive actions, validation failures
- **Info**: Information, tips, neutral notifications

### **Typography Hierarchy**

1. **Display Text**: Hero sections, brand titles
2. **Headings**: Page titles, section headers, component titles
3. **Body Text**: Primary content, descriptions, labels
4. **Small Text**: Metadata, captions, fine print

### **Spacing Guidelines**

- **Use the 8px grid system** for all spacing decisions
- **Consistent spacing** creates visual rhythm and hierarchy
- **Smaller spaces** (xs, sm) for tight groupings
- **Larger spaces** (lg, xl, 2xl+) for section separation

### **Shadow Usage**

- **xs/sm**: Subtle elevation for inputs, small cards
- **md**: Standard cards, dropdowns, tooltips
- **lg**: Important modals, elevated panels
- **xl**: Hero sections, major overlays

---

## ♿ **Accessibility**

### **Color Accessibility**
- All color combinations meet **WCAG AA contrast ratios**
- Color is never the only means of conveying information
- Error states include both color and iconography

### **Focus Management**
- All interactive elements have visible focus indicators
- Focus ring uses brand primary color with proper contrast
- Logical tab order throughout all components

### **Screen Reader Support**
- Semantic HTML elements used throughout
- ARIA labels provided for complex components
- Form fields properly associated with labels
- Loading and error states announced to screen readers

### **Keyboard Navigation**
- All interactive elements keyboard accessible
- Modal focus management with focus trapping
- Escape key closes overlays and modals

---

## 🚀 **Implementation**

### **Getting Started**

1. **Import Design Tokens**
```tsx
import '@/styles/tokens.css'
```

2. **Use Shared Components**
```tsx
import { Button, MetricCard, FormField } from '@/components/shared'
```

3. **Apply Typography Classes**
```tsx
<h1 className="text-heading-xl">Page Title</h1>
<p className="text-body-lg">Body content</p>
```

4. **Use Spacing Tokens**
```tsx
<div className="p-lg m-md space-y-sm">
  {/* Content with consistent spacing */}
</div>
```

### **Customization**

#### **Extending Colors**
```css
:root {
  --custom-brand: #your-color;
}
```

#### **Custom Components**
```tsx
// Follow established patterns
const CustomCard = ({ children, ...props }) => (
  <div className="bg-white rounded-lg shadow-md p-lg border border-gray-200">
    {children}
  </div>
)
```

---

## 📝 **Development Guidelines**

### **Component Creation Checklist**

- [ ] **TypeScript interfaces** for all props
- [ ] **Responsive design** considerations
- [ ] **Accessibility features** implemented
- [ ] **Design tokens** used throughout
- [ ] **Consistent naming** conventions
- [ ] **Error boundaries** where appropriate
- [ ] **Documentation** and usage examples

### **Best Practices**

1. **Always use design tokens** instead of hardcoded values
2. **Prefer composition** over large monolithic components
3. **Include loading and error states** in interactive components
4. **Test with screen readers** and keyboard navigation
5. **Follow the established spacing system** religiously
6. **Use semantic HTML** elements for better accessibility

### **Anti-Patterns to Avoid**

❌ **Hardcoded colors and spacing**
```tsx
<div style={{ padding: '20px', color: '#123456' }} />
```

✅ **Design tokens**
```tsx
<div className="p-lg text-brand-primary" />
```

❌ **Inconsistent component APIs**
```tsx
<Button color="red" /> vs <Card variant="danger" />
```

✅ **Consistent naming**
```tsx
<Button variant="destructive" /> and <Card variant="destructive" />
```

---

## 📊 **Metrics & Success Criteria**

### **Design Consistency**
- **95%+ design token usage** across all components
- **Zero hardcoded colors** in production code
- **Consistent spacing** following 8px grid system

### **Developer Experience**
- **TypeScript coverage**: 100% of component props
- **Component reuse rate**: 80%+ using shared components
- **Build time**: <30 seconds for design system updates

### **Accessibility Compliance**
- **WCAG AA compliance** across all components
- **Screen reader compatibility** tested and verified
- **Keyboard navigation** working for all interactive elements

### **Performance**
- **Bundle size impact**: <50KB for complete design system
- **Runtime performance**: No layout shifts from design system
- **CSS custom property support**: 100% modern browser compatibility

---

## 🔧 **Tools & Integration**

### **Development Tools**
- **Tailwind CSS**: Utility-first framework with custom tokens
- **CSS Custom Properties**: Runtime theme switching capability
- **TypeScript**: Type-safe component development
- **React**: Component library foundation

### **Design Tools Integration**
- **Figma Tokens**: Design tokens exported from Figma
- **Storybook**: Component documentation and testing
- **Chromatic**: Visual regression testing

### **Build Tools**
- **Vite**: Fast development and build process
- **PostCSS**: CSS processing and optimization
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting

---

## 🎯 **Roadmap & Future Enhancements**

### **Phase 4: Advanced Features**
- [ ] **Dark mode support** with theme switching
- [ ] **Animation library** with consistent motion design
- [ ] **Icon system** with standardized iconography
- [ ] **Data visualization** components (charts, graphs)

### **Phase 5: Developer Tools**
- [ ] **Storybook integration** for component playground
- [ ] **Design token automation** from Figma
- [ ] **Visual regression testing** setup
- [ ] **Performance monitoring** for design system

### **Phase 6: Advanced Patterns**
- [ ] **Layout components** (Grid, Stack, Cluster)
- [ ] **Advanced form patterns** (multi-step, validation)
- [ ] **Data table components** with sorting/filtering
- [ ] **Responsive navigation** patterns

---

This design system provides a solid foundation for building consistent, accessible, and maintainable user interfaces. It's designed to grow with your product while maintaining design quality and developer experience.

For questions or contributions, please refer to the [Code Review Guidelines](./CODE_REVIEW_GUIDELINES.md) and [Component Extraction Plan](./COMPONENT_EXTRACTION_PLAN.md).

**Built with ❤️ for Carreta SaaS**