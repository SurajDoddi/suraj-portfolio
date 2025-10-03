# Suraj Doddi - Portfolio Website

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean design inspired by professional portfolios
- 🌓 Dark mode support with smooth transitions
- 📱 Fully responsive across all devices
- ⚡ Built with Next.js 14 (App Router) for optimal performance
- 🎯 Smooth scroll navigation with active section highlighting
- ♿ Accessible and SEO-optimized
- 🔍 JSON-LD structured data for better search engine visibility

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository or extract the files:
```bash
cd suraj-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Add your profile image:
   - Place your photo as `public/profile.jpg` (or update the path in `components/Hero.tsx`)

4. (Optional) Add your resume PDF:
   - Place your resume as `public/resume.pdf`

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Customization

### Update Personal Information

Edit `/lib/data.ts` to update:
- Personal info (name, email, phone, links)
- Skills and technologies
- Projects
- Work experience
- Education
- Achievements
- Certifications

### Change Theme Colors

Edit `tailwind.config.ts` to customize the color scheme. The default uses indigo/blue as the primary color.

### Modify Sections

All components are in the `/components` directory:
- `Navigation.tsx` - Top navigation bar
- `Hero.tsx` - Landing section with introduction
- `About.tsx` - About me section
- `Skills.tsx` - Skills and technologies
- `Projects.tsx` - Featured projects
- `Experience.tsx` - Work experience timeline
- `Education.tsx` - Education, achievements, certifications
- `Contact.tsx` - Contact information

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `.next`

### Deploy to Other Platforms

Build the static site:
```bash
npm run build
```

The output will be in the `.next` folder.

## Project Structure

```
suraj-portfolio/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Home page
├── components/          # React components
├── lib/
│   └── data.ts         # Portfolio data
├── public/             # Static assets
│   ├── profile.jpg     # Your photo (add this)
│   └── resume.pdf      # Your resume (add this)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Performance

This portfolio is optimized for performance:
- Server-side rendering with Next.js
- Image optimization with Next.js Image component
- Minimal JavaScript bundle size
- Fast page loads and smooth transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

## Contact

Suraj Doddi
- Email: surajdoddi64@gmail.com
- Phone: +1 (352) 246-7027
- GitHub: [SurajDoddi](https://github.com/SurajDoddi)
- LinkedIn: [DoddiSuraj](https://linkedin.com/in/DoddiSuraj)

---

Built with ❤️ using Next.js and Tailwind CSS

