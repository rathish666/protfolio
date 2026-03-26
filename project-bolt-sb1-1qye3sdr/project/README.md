# RapidSite Studio - Portfolio Website

A modern, high-converting portfolio website for a freelance web developer targeting local businesses.

## Features

- Modern dark theme with red accents
- Fully responsive mobile-first design
- Smooth animations and transitions
- WhatsApp integration for lead generation
- Portfolio showcase section
- Pricing plans
- Client testimonials
- Contact form
- Sticky navigation bar
- Floating WhatsApp button
- SEO optimized

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

## Customization

### Update WhatsApp Number

The WhatsApp number is currently set to `1234567890`. Replace this with your actual WhatsApp number in the following files:

1. `src/components/Hero.tsx`
2. `src/components/Pricing.tsx`
3. `src/components/Contact.tsx`
4. `src/components/WhatsAppButton.tsx`

Search for `https://wa.me/1234567890` and replace with your number in international format (e.g., `https://wa.me/919876543210`).

### Update Contact Information

Edit the contact details in `src/components/Contact.tsx`:
- Phone number
- Email address
- Location

### Customize Colors

The website uses a dark theme with red accents. To customize colors:
- Red: `red-600` (primary color)
- Black: `black` (background)
- Gray: Various shades for text and cards

## Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/your-repo-name",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

4. Deploy:
```bash
npm run deploy
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to Netlify

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Technologies Used

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Portfolio.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   ├── WhatsAppButton.tsx
│   └── Footer.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## License

MIT
