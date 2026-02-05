# Abdullah Abaker Muhammad Khammis - Professional Website

A modern, bilingual (Arabic/English) professional portfolio website showcasing the career, expertise, and legal services of Mr. Abdullah Abaker Muhammad Khammis.

## Features

- ✅ **Fully Bilingual**: Arabic (RTL) and English (LTR) support with seamless language switching
- ✅ **Responsive Design**: Mobile-first approach, works perfectly on all devices
- ✅ **Professional Arabic Fonts**: Tajawal & Amiri for beautiful Arabic typography
- ✅ **Modern English Fonts**: Inter & Playfair Display for elegant English text
- ✅ **Contact Form Integration**: Formspree integration for email delivery
- ✅ **CV Download Modal**: Prepare to add PDF CV files
- ✅ **SEO Optimized**: Proper meta tags and semantic HTML
- ✅ **Accessibility**: WCAG compliant with proper ARIA labels

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Form Handling**: Formspree
- **Deployment**: Vercel/Netlify ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- Git (optional)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
abdalla-website-new/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── education/         # Education page
│   │   ├── experience/        # Experience page
│   │   ├── legal/             # Legal services page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable components
│   │   ├── ContactForm.tsx   # Contact form with Formspree
│   │   ├── CVModal.tsx       # CV download modal
│   │   ├── Footer.tsx        # Site footer
│   │   └── Header.tsx        # Site header with navigation
│   ├── context/              # React context
│   │   └── LanguageContext.tsx
│   └── data/                 # Translation files
│       ├── ar.json          # Arabic translations
│       └── en.json          # English translations
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

### Updating Content

All content is stored in JSON translation files:
- **Arabic**: `src/data/ar.json`
- **English**: `src/data/en.json`

Simply edit these files to update text content.

### Changing Colors

Colors are defined in `tailwind.config.ts`:
- Navy blue palette for primary colors
- Gold palette for accent colors

### Adding CV Files

Place PDF files in the `public/` directory and update the CV modal buttons in `src/components/CVModal.tsx` to link to them.

### Contact Form

The contact form uses Formspree. The current form ID is configured in `src/components/ContactForm.tsx`. To use your own:

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Replace the form endpoint in `ContactForm.tsx`

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify

1. Push code to GitHub
2. Import project in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

© 2026 Abdullah Abaker Muhammad Khammis. All rights reserved.

## Contact

For questions or support, contact: jokejoke72@gmail.com
