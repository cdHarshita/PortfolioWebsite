# Development Guide

## Project Architecture

### Component Organization

All components follow a consistent pattern:

1. **Client-side markers**: `'use client'` at the top for interactive components
2. **Imports**: React, Framer Motion, UI components
3. **Props interface**: Typed props for reusability
4. **Component logic**: Main component code
5. **Export**: Named export for clarity

### Naming Conventions

- **Components**: PascalCase (e.g., `Hero.tsx`, `BackToTop.tsx`)
- **Files**: PascalCase for components, lowercase for utilities
- **CSS Classes**: kebab-case (Tailwind convention)
- **Variables**: camelCase

## Working with Components

### Creating a New Section Component

```tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';

export const NewSection: React.FC = () => {
  return (
    <section id="new-section" className="section">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Section Title
        </motion.h2>

        {/* Your content */}
      </div>
    </section>
  );
};
```

### Framer Motion Animations

**Scroll-triggered animations** (most common):
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

**Hover animations**:
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

**Continuous animations**:
```tsx
<motion.div
  animate={{ y: [0, -10, 0] }}
  transition={{ duration: 3, repeat: Infinity }}
>
  Bouncing content
</motion.div>
```

## Styling Guide

### CSS Variables (Use these!)

```css
/* Colors */
--primary: #6d5dd3;
--secondary: #e8a7c9;
--accent: #f8d7e8;

/* Text colors */
--text-primary: #2d1b4e;
--text-secondary: #7c6b8f;

/* Backgrounds */
--dark-bg: #ffffff;
--light-bg: #f5eff8;

/* Utility */
--border-color: #e8dcf0;
```

Access in components:
```tsx
style={{ color: 'var(--primary)' }}
className="text-primary"  // Via Tailwind
```

### Responsive Breakpoints

Use Tailwind's built-in breakpoints:
```tsx
<div className="text-base md:text-lg lg:text-2xl">
  Responsive text
</div>
```

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### Utility Classes

Predefined in `globals.css`:
```tsx
<div className="section">
  <h2 className="section-title">Title</h2>
  <button className="button-primary">Button</button>
  <div className="card">Card content</div>
  <span className="badge">Badge</span>
</div>
```

## Type Safety

Always use TypeScript interfaces for props:

```tsx
interface Props {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
}

export const Component: React.FC<Props> = ({ 
  children, 
  variant = 'primary' 
}) => {
  // Component code
};
```

## Common Patterns

### Animated Container with Staggered Children

```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

return (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    {items.map((item) => (
      <motion.div key={item.id} variants={itemVariants}>
        {item.content}
      </motion.div>
    ))}
  </motion.div>
);
```

### Active Section Highlighting in Navbar

The Navbar automatically detects the active section:
```tsx
const handleScroll = () => {
  const sections = navItems.map((item) => item.href.slice(1));
  for (const section of sections) {
    const element = document.getElementById(section);
    if (element) {
      const rect = element.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        setActiveSection(section);
        break;
      }
    }
  }
};
```

## Form Handling

The Contact form uses React state:

```tsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};
```

To add backend integration:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    // Handle response
  } catch (error) {
    console.error(error);
  }
};
```

## Performance Optimization

### Code Splitting

Use dynamic imports for large components:

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>,
});
```

### Image Optimization

Always use Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/photo.jpg"
  alt="Description"
  width={400}
  height={300}
  priority // Use only for above-the-fold images
/>
```

### Memoization

For expensive computations:

```tsx
import { useMemo } from 'react';

const expensiveValue = useMemo(() => {
  return complexCalculation(data);
}, [data]);
```

## Testing Locally

### Mobile Preview
- Right-click → Inspect → Toggle Device Toolbar
- Or press `Cmd+Shift+M` (Mac) / `Ctrl+Shift+M` (Windows)

### Performance Testing
- DevTools → Performance tab → Record
- Lighthouse → Cmd+Shift+P → Lighthouse

### Accessibility Testing
- axe DevTools extension
- Wave browser extension

## Debugging

### Next.js Debug Mode
```bash
NODE_OPTIONS='--inspect' npm run dev
```

### Console Logging
```tsx
console.log('debug:', variable);
console.group('Section');
console.log('data', data);
console.groupEnd();
```

### React DevTools
- Install React DevTools browser extension
- Inspect components and their props

## Best Practices

✅ **Do:**
- Use TypeScript types for all props
- Keep components small and focused
- Use CSS variables for colors
- Add meaningful comments
- Test responsiveness
- Use semantic HTML
- Optimize images

❌ **Don't:**
- Use `any` type in TypeScript
- Inline styles (use Tailwind)
- Magic numbers (use variables)
- Disabled animations without reason
- Large bundle sizes
- Hardcoded values

## Common Issues & Solutions

### Issue: Component not re-rendering
**Solution**: Check if state is correctly updated
```tsx
// Wrong
state.array.push(item);

// Correct
setArray([...state.array, item]);
```

### Issue: Animation not working
**Solution**: Check if component has `'use client'` at top
```tsx
'use client'; // Add this!

import { motion } from 'framer-motion';
```

### Issue: Styles not applying
**Solution**: Check class name spelling
```tsx
className="text-primary"  // ✅ Correct
className="text-primaryy"  // ❌ Typo
```

### Issue: Navbar not updating active section
**Solution**: Ensure section IDs match navbar href values
```tsx
// Navbar
{ label: 'About', href: '#about' }

// Page
<section id="about">...</section>
```

## Environment Variables

Create `.env.local` for sensitive data:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
SECRET_KEY=your_secret_key
```

Access in components:
```tsx
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

Note: Only `NEXT_PUBLIC_*` variables are accessible in the browser.

---

## Resources

- 📚 [Next.js Documentation](https://nextjs.org/docs)
- 🎨 [Tailwind CSS](https://tailwindcss.com)
- ✨ [Framer Motion](https://www.framer.com/motion/)
- 🔍 [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- 🎯 [React Best Practices](https://react.dev/learn)

Happy coding! 🚀
