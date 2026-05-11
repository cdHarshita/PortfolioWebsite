# Installation & Setup Guide

## Quick Start

### Step 1: Install Dependencies
```bash
cd harshita-portfolio
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:3000`

---

## Detailed Setup

### Prerequisites
- Node.js 18 or higher (check with `node --version`)
- npm 9+ or yarn

### Step 1: Verify Node Installation
```bash
node --version  # Should be v18 or higher
npm --version   # Should be v9 or higher
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `next@14.2.0` - React framework
- `react@18.3.1` - UI library
- `framer-motion@10.18.0` - Animations
- `lucide-react@0.408.0` - Icons
- `tailwindcss@3.4.0` - Styling
- TypeScript and dev dependencies

### Step 3: Configuration Files
The following files are pre-configured:
- `next.config.ts` - Next.js settings
- `tailwind.config.ts` - Tailwind CSS theme
- `tsconfig.json` - TypeScript options
- `postcss.config.mjs` - CSS processing
- `.eslintrc.json` - Code linting

### Step 4: Run Development Server
```bash
npm run dev
```

You should see:
```
> harshita-portfolio@1.0.0 dev
> next dev

  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Environments: .env.local

Ready in 1.2s
```

---

## Available Scripts

### Development
```bash
npm run dev          # Start development server with hot reload
```

### Production
```bash
npm run build        # Build for production
npm run start        # Start production server
```

### Code Quality
```bash
npm run lint         # Run ESLint
```

---

## Project Structure Explanation

```
app/
  ├── layout.tsx          # Root layout (wraps all pages)
  ├── page.tsx            # Home page with all sections
  └── .next/              # Next.js build output (auto-generated)

components/
  ├── Navbar.tsx          # Navigation bar
  ├── Hero.tsx            # Hero section
  ├── About.tsx           # About me
  ├── Experience.tsx      # Experience timeline
  ├── Projects.tsx        # Featured projects
  ├── Skills.tsx          # Technical skills
  ├── Achievements.tsx    # Achievements
  ├── Contact.tsx         # Contact form
  ├── BackToTop.tsx       # Back to top button
  └── ui/                 # Reusable components
      ├── Button.tsx      # Button component
      ├── Card.tsx        # Card component
      └── Badge.tsx       # Badge component

styles/
  └── globals.css         # Global styles & CSS variables

public/
  └── images/             # For your images (currently empty)

Configuration:
  ├── next.config.ts      # Next.js configuration
  ├── tailwind.config.ts  # Tailwind theme
  ├── tsconfig.json       # TypeScript configuration
  ├── postcss.config.mjs  # CSS processing
  ├── .eslintrc.json      # Linting rules
  ├── .gitignore          # Git ignore patterns
  └── package.json        # Dependencies & scripts
```

---

## Customization Guide

### 1. Change Colors

Edit `styles/globals.css`:
```css
:root {
  --primary: #6d5dd3;      /* Main color */
  --secondary: #e8a7c9;    /* Secondary color */
  --accent: #f8d7e8;       /* Accent color */
  /* ... other colors ... */
}
```

### 2. Update Content

Each section is its own component:

**Hero** (`components/Hero.tsx`):
- Change heading and description
- Update CTA button text

**About** (`components/About.tsx`):
- Update bio text
- Change tech stack tags

**Projects** (`components/Projects.tsx`):
- Add/remove projects
- Update descriptions
- Change tags

**Skills** (`components/Skills.tsx`):
- Add/remove skills
- Reorganize categories

### 3. Add Images

1. Place images in `public/images/`
2. Update components with Next.js Image:

```tsx
import Image from 'next/image';

<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={400}
  height={300}
  priority
/>
```

### 4. Update Meta Tags

Edit `app/layout.tsx` metadata:
```tsx
export const metadata: Metadata = {
  title: 'Your Name - Your Title',
  description: 'Your description',
  // ... other fields
};
```

### 5. Modify Navigation Links

Edit `components/Navbar.tsx`:
```tsx
const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  // Add more items
];
```

---

## Deployment

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"
5. Done! Your site is live

### Option 2: Netlify

1. Build locally:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag & drop `.next` folder to deploy
4. Or connect GitHub for automatic deployments

### Option 3: Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD npm start
```

Build & run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## Troubleshooting

### Issue: Port 3000 already in use
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### Issue: Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build errors
```bash
npm run lint              # Check for errors
npm run build             # Try building
```

### Issue: Styles not applying
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

---

## Performance Tips

1. **Image Optimization**: Use Next.js Image component
2. **Code Splitting**: Dynamic imports for large components
3. **CSS**: Tailwind CSS is already optimized
4. **Animations**: Framer Motion handles GPU acceleration

---

## Browser Support

Tested and supported on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Next Steps

1. ✅ Install dependencies
2. ✅ Run dev server
3. 📝 Customize content
4. 🖼️ Add images
5. 🌐 Deploy to Vercel/Netlify

## Need Help?

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 🎨 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- ✨ [Framer Motion Docs](https://www.framer.com/motion/)
- 🎯 [Lucide Icons](https://lucide.dev/)

---

**Happy coding! 🚀**
