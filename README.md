# Dev Portfolio

A clean personal portfolio site showcasing projects and contact information.

## Features
- **Hero Section**: Prominent display of name and role with elegant typography.
- **About Section**: Descriptive paragraph highlighting skills and experience.
- **Project Showcase**: Three responsive project cards with titles, descriptions, and visual presentation.
- **Contact Form**: Fully accessible form with client-side validation, honeypot spam protection, and simulated submission feedback.

## Tech Stack
- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom warm minimalism theme
- **Animations**: Native CSS animations and transitions
- **Testing**: [Vitest](https://vitest.dev/) + [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/)
- **Performance**: Optimized build configuration, lazy loading, and debounced inputs

## Design System
- **Aesthetic**: Warm minimalism with organic contrast
- **Colors**:
  - Background: `#faf8f5` (beige canvas)
  - Text: `#1a2e1a` (dark green)
  - Accent: `#e66000` (burnt orange)
- **Typography**:
  - Headings: **Fraunces** with `-0.05em` letter-spacing
  - Body: **Satoshi** at 1.6 line height, max-width 65ch
- **Layout**: Centered vertical flow with generous padding; responsive grid for project cards
- **Interactions**: Hover-lift on cards, focus glow on inputs, scroll-triggered slide-up animations

## Folder Structure
```
src/
├── components/
│   ├── ContactForm.tsx
│   └── ProjectCard.tsx
├── App.tsx
├── main.tsx
└── style.ts
public/
├── images/
│   └── project-placeholder.jpg
index.html
vite.config.ts
package.json
tests/
├── app.test.js
├── api.test.js
└── README.md
```

## Setup Instructions
1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage
- **Development**: `npm run dev`
- **Build**: `npm run build` (generates optimized static assets in `/dist`)
- **Preview Build**: `npm run preview`
- **Test**: `npm run test`

## Contact Form Behavior
The contact form simulates submission without a backend:
- Client-side validation for name, email, and message fields
- Hidden honeypot field to deter spam bots
- Success message appears after valid submission
- No actual email delivery (static site limitation)

> **Note**: This is a static site. To enable real email delivery, integrate with a service like Resend or Supabase Functions in production.

## Deployment
Deployed via [Vercel](https://vercel.com/) for optimal performance:
- Automatic CI/CD from Git
- Global CDN distribution
- Instant cache invalidation
- Zero-config TypeScript and React support

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git-repositories?import_url=https://github.com/your-repo/app_8a39)

## Accessibility
- Semantic HTML structure
- Proper form labeling and error messaging
- Keyboard navigation support
- Sufficient color contrast (AA compliant)
- Responsive design for all screen sizes

## Performance Notes
- Self-hosted Tailwind CSS to eliminate render-blocking requests
- Preloaded critical fonts (Fraunces, Satoshi)
- Lazy-loaded project images
- Debounced input handlers to reduce re-renders
- Code splitting via Vite configuration
- Minified and compressed production bundle (~45KB)

## Testing
Comprehensive test suite ensures reliability:
- Component rendering and content validation
- Form validation logic
- User interaction flows
- Responsive behavior expectations

Run tests with:
```bash
npm test
```

See `tests/README.md` for detailed test coverage information.

## Future Enhancements
- Add real email integration via Resend API
- Implement analytics with PostHog
- Add dark mode toggle
- Include blog section with markdown support
- Add SEO meta tags and Open Graph support