# React Components Library with Tailwind CSS

This project demonstrates a collection of reusable React components built with TypeScript and styled with Tailwind CSS.

## Components

### Header
A responsive navigation header with search functionality.

**Props:**
- `title?: string` - Header title (default: "My App")
- `showSearch?: boolean` - Show search bar (default: false)
- `onSearchChange?: (value: string) => void` - Search change handler

**Usage:**
```tsx
<Header 
  title="My Application" 
  showSearch={true}
  onSearchChange={(value) => console.log(value)}
/>
```

### Card
A flexible card component with optional image, actions, and different variants.

**Props:**
- `title?: string` - Card title
- `subtitle?: string` - Card subtitle
- `content?: string` - Card content
- `imageUrl?: string` - Image URL
- `actions?: React.ReactNode` - Action buttons
- `variant?: 'default' | 'outlined' | 'elevated'` - Card style variant
- `size?: 'sm' | 'md' | 'lg'` - Card size

**Usage:**
```tsx
<Card
  title="Card Title"
  subtitle="Card Subtitle"
  content="Card content goes here..."
  variant="elevated"
  actions={
    <CardActions>
      <CardButton variant="primary">Action</CardButton>
    </CardActions>
  }
/>
```

### Form
A dynamic form component with validation support.

**Props:**
- `title?: string` - Form title
- `fields: FormField[]` - Array of form fields
- `onSubmit: (data: Record<string, string>) => void` - Submit handler
- `submitButtonText?: string` - Submit button text
- `loading?: boolean` - Loading state

**Usage:**
```tsx
const fields = [
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'message', label: 'Message', type: 'textarea', required: true }
];

<Form
  title="Contact Form"
  fields={fields}
  onSubmit={(data) => console.log(data)}
/>
```

### Button
A versatile button component with multiple variants and sizes.

**Props:**
- `variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'` - Button style
- `size?: 'sm' | 'md' | 'lg'` - Button size
- `loading?: boolean` - Show loading spinner
- `disabled?: boolean` - Disabled state
- `fullWidth?: boolean` - Full width button
- `icon?: React.ReactNode` - Button icon

**Usage:**
```tsx
<Button 
  variant="primary" 
  size="lg" 
  loading={isLoading}
  onClick={handleClick}
>
  Submit
</Button>
```

### Modal
A modal dialog component with overlay and escape key handling.

**Props:**
- `isOpen: boolean` - Modal visibility
- `onClose: () => void` - Close handler
- `title?: string` - Modal title
- `size?: 'sm' | 'md' | 'lg' | 'xl'` - Modal size
- `closeOnOverlayClick?: boolean` - Close on overlay click

**Usage:**
```tsx
<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Modal Title"
>
  <p>Modal content goes here...</p>
  <ModalFooter>
    <Button onClick={() => setIsModalOpen(false)}>Close</Button>
  </ModalFooter>
</Modal>
```

### Input
A form input component with label, error handling, and icons.

**Props:**
- `label?: string` - Input label
- `error?: string` - Error message
- `helperText?: string` - Helper text
- `variant?: 'default' | 'filled' | 'outlined'` - Input style
- `size?: 'sm' | 'md' | 'lg'` - Input size
- `icon?: React.ReactNode` - Input icon

**Usage:**
```tsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  required
  error={emailError}
  icon={<EmailIcon />}
/>
```

### Layout
A container component for consistent page layouts.

**Props:**
- `maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'` - Maximum width
- `padding?: 'none' | 'sm' | 'md' | 'lg'` - Padding size

**Usage:**
```tsx
<Layout maxWidth="xl" padding="lg">
  <h1>Page Content</h1>
</Layout>
```

### Grid
A responsive grid system for layout organization.

**Props:**
- `cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12` - Number of columns
- `gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl'` - Grid gap
- `responsive?` - Responsive breakpoints

**Usage:**
```tsx
<Grid 
  cols={1} 
  gap="md"
  responsive={{
    md: 2,
    lg: 3
  }}
>
  <div>Grid item 1</div>
  <div>Grid item 2</div>
  <div>Grid item 3</div>
</Grid>
```

## Features

- **Fully Responsive** - All components are mobile-first and responsive
- **TypeScript Support** - Complete type safety with TypeScript interfaces
- **Tailwind CSS** - Utility-first CSS styling
- **Accessibility** - Components follow WCAG accessibility guidelines
- **Customizable** - Easy to customize with props and CSS classes
- **Modern React** - Built with modern React patterns and hooks

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

## Usage in Your Project

Import components from the components directory:

```tsx
import { Header, Card, Button, Form } from './components';
```

Or import individual components:

```tsx
import Header from './components/Header';
import Card from './components/Card';
```

## Styling

All components use Tailwind CSS classes. Make sure Tailwind CSS is properly configured in your project:

1. Install Tailwind CSS:
```bash
npm install -D tailwindcss postcss autoprefixer
```

2. Add Tailwind directives to your CSS:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

3. Configure `tailwind.config.js` to include your component files:
```js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // ... rest of config
}
```

## Contributing

Feel free to extend and modify these components for your specific needs. The components are designed to be flexible and customizable.
