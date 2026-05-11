# Harshita's Portfolio Website

A modern, fully responsive portfolio website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features

✨ **Modern Design**
- Pixel-perfect match to Figma design
- Fully responsive (mobile-first)
- Smooth scroll animations

🎨 **User Experience**
- Sticky navbar with active section highlighting
- Mobile hamburger menu
- Back-to-top button (appears after scrolling)
- Smooth transitions and hover effects

⚡ **Performance**
- Built with Next.js 14 (App Router)
- Optimized images
- CSS-in-JS with Tailwind
- Framer Motion for animations

🔧 **Developer Experience**
- TypeScript throughout
- Custom UI components
- Reusable component architecture
- Clean, maintainable code

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Caveat, DM Sans)
- **Language**: TypeScript

## Project Structure

```
harshita-portfolio/
├── app/
│   ├── layout.tsx           # Root layout with Navbar, Footer, BackToTop
│   └── page.tsx             # Home page with all sections
├── components/
│   ├── Navbar.tsx           # Navigation with mobile menu
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About me section
│   ├── Experience.tsx       # Experience timeline
│   ├── Projects.tsx         # Featured projects
│   ├── Skills.tsx           # Skills & tech stack
│   ├── Achievements.tsx     # Achievements & milestones
│   ├── Contact.tsx          # Contact form & info
│   ├── BackToTop.tsx        # Back to top button
│   └── ui/
│       ├── Button.tsx       # Reusable button component
│       ├── Card.tsx         # Reusable card component
│       └── Badge.tsx        # Reusable badge component
├── styles/
│   └── globals.css          # Global styles & CSS variables
├── public/
│   └── images/              # Image assets placeholder
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── postcss.config.mjs       # PostCSS configuration
└── package.json             # Dependencies

```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd harshita-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Colors
Edit CSS variables in `styles/globals.css`:
```css
:root {
  --primary: #6d5dd3;
  --secondary: #e8a7c9;
  --accent: #f8d7e8;
  /* ... */
}
```

### Content
- Hero: `components/Hero.tsx`
- About: `components/About.tsx`
- Projects: `components/Projects.tsx`
- Skills: `components/Skills.tsx`
- And more...

### Images
Replace image placeholders with actual images:
1. Add images to `public/images/`
2. Update component imports in respective files

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- CSS-in-JS with Tailwind for minimal bundle size
- Lazy loading for animations
- Viewport-based animation triggers

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push

### Other Platforms

- **Netlify**: Supports Next.js with zero config
- **AWS Amplify**: Full-featured deployment
- **Docker**: Build image for custom deployment

## SEO

- Meta tags configured in `app/layout.tsx`
- Open Graph image support
- Twitter card integration
- Structured semantic HTML
- Responsive design for mobile search

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Responsive text sizing

## Animation Performance

- Hardware-accelerated animations
- GPU-optimized transforms
- Reduced motion support (respects `prefers-reduced-motion`)
- Optimized Framer Motion usage

## Contributing

To modify or extend this portfolio:

1. Create a new branch
2. Make your changes
3. Test responsiveness
4. Commit with clear messages
5. Push and create a pull request

## License

Personal portfolio - All rights reserved © 2024

## Contact

- Email: hello@harshita.dev
- LinkedIn: linkedin.com/in/harshita
- GitHub: github.com/cdharshita
- Twitter: @harshita

---

Built with code and sakura petals. ✨
