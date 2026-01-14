# Premium PDF Toolkit

A fully functional, production-ready PDF toolkit website with stunning "old money" aesthetic. Built with Next.js 14, featuring client-side PDF processing for complete privacy and security.

![PDF Toolkit](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

### Core PDF Tools
- **Merge PDF** - Combine multiple PDFs with drag-to-reorder
- **Split PDF** - Extract pages by ranges or split into individual files
- **Compress PDF** - Reduce file size with smart compression
- **PDF to JPG** - Convert pages to high-quality JPG images
- **PDF to PNG** - Export pages as PNG with transparency
- **PDF to Text** - Extract all text content
- **JPG to PDF** - Convert images to professional PDFs
- **Rotate PDF** - Rotate pages to correct orientation
- **Protect PDF** - Add password protection
- **Unlock PDF** - Remove password protection

### Premium UI/UX
- **Old Money Color Scheme** - Deep navy blues, rich creams, subtle golds
- **Responsive Design** - Perfect on desktop, tablet, and mobile
- **Dark Mode** - Elegant dark theme with localStorage persistence
- **Smooth Animations** - Framer Motion powered interactions
- **Premium Hover Effects** - Gold glows and soft shadows
- **Drag & Drop** - Intuitive file upload with visual feedback

### Technical Excellence
- **100% Client-Side Processing** - No server uploads, complete privacy
- **Real-Time Progress** - Live progress bars with percentages
- **Auto-Zip Downloads** - Multiple files automatically zipped
- **PDF Thumbnails** - Preview uploaded PDFs
- **File Validation** - Size and type checking (max 100MB)
- **TypeScript** - Full type safety throughout

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone or navigate to the project directory
cd ilovepdf

# Install dependencies (if not already done)
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development Server

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
ilovepdf/
├── app/
│   ├── layout.tsx              # Root layout with SEO
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + Tailwind
│   └── tools/                  # Tool pages
│       ├── merge-pdf/
│       ├── split-pdf/
│       ├── compress-pdf/
│       ├── pdf-to-jpg/
│       ├── pdf-to-png/
│       ├── pdf-to-text/
│       ├── jpg-to-pdf/
│       ├── rotate-pdf/
│       ├── protect-pdf/
│       └── unlock-pdf/
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── progress.tsx
│   ├── layout/                 # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/                   # Homepage components
│   │   ├── HeroSection.tsx
│   │   ├── FeatureGrid.tsx
│   │   ├── HowItWorks.tsx
│   │   └── TestimonialsCarousel.tsx
│   ├── tools/                  # Tool components
│   │   ├── FileUploader.tsx
│   │   ├── FileList.tsx
│   │   ├── ProgressBar.tsx
│   │   └── DownloadSection.tsx
│   └── theme/
│       └── ThemeProvider.tsx
├── lib/
│   ├── pdf/                    # PDF processing logic
│   │   ├── converters.ts       # PDF conversions
│   │   ├── merge.ts            # Merge PDFs
│   │   ├── split.ts            # Split PDF
│   │   ├── compress.ts         # Compress PDF
│   │   ├── rotate.ts           # Rotate pages
│   │   ├── protect.ts          # Password protection
│   │   └── preview.ts          # Thumbnails
│   └── utils/                  # Utility functions
│       ├── cn.ts               # Class name utilities
│       ├── file-validation.ts  # File validation
│       ├── download-helper.ts  # Download utilities
│       └── zip-helper.ts       # ZIP creation
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── next.config.mjs             # Next.js configuration
└── package.json                # Dependencies
```

## 🎨 Design System

### Color Palette

```javascript
colors: {
  navy: {
    DEFAULT: '#0A2540',
    dark: '#051629',
    midnight: '#030F1F'  // Dark mode
  },
  cream: {
    DEFAULT: '#F5F5F0',
    light: '#FAFAF8',
    dark: '#2A2A28'      // Dark mode
  },
  gold: {
    DEFAULT: '#D4AF37',
    light: '#E6C96B',
    dark: '#B8941F'
  },
  taupe: {
    DEFAULT: '#8B7355',
    light: '#A89176'
  }
}
```

### Typography
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Inter (sans-serif, clean)

### Animations
- `fadeIn` - Smooth fade-in effect
- `slideUp` - Slide up with fade
- `goldGlow` - Pulsing gold glow
- `float` - Gentle floating motion
- `file-drop` - File drop animation with physics

## 📦 Dependencies

### Core
- `next@14.2.13` - React framework
- `react@18.3.1` - UI library
- `typescript@5` - Type safety

### PDF Processing
- `pdf-lib@1.17.1` - PDF manipulation
- `pdfjs-dist@4.0.379` - PDF rendering & preview
- `jspdf@2.5.2` - Generate PDFs from images
- `html2canvas@1.4.1` - Screenshot capability

### UI/Styling
- `tailwindcss@3.4.1` - Utility-first CSS
- `framer-motion@11.0.3` - Smooth animations
- `lucide-react@0.344.0` - Premium icons
- `@radix-ui/*` - Accessible components

### Utilities
- `jszip@3.10.1` - Multi-file downloads
- `file-saver@2.0.5` - Download helper
- `react-dropzone@14.2.3` - Drag-drop functionality
- `class-variance-authority` - Component variants
- `clsx` + `tailwind-merge` - Class name utilities

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file if needed (currently not required):

```bash
# Add any API keys or configuration here
```

### Next.js Configuration

The `next.config.mjs` is pre-configured for:
- PDF.js worker support
- Client-side fallbacks (no fs, path, etc.)
- Optimized builds

### Tailwind Configuration

Custom theme extends with:
- Old money color palette
- Custom fonts (Playfair Display, Inter)
- Premium animations
- Gradient utilities

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### Manual Deployment

```bash
# Build for production
npm run build

# The production build is in .next/ directory
# Serve using: npm start
```

## 🎯 Performance

### Lighthouse Scores (Target)
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 95+
- **SEO**: 100

### Optimizations
- Code splitting by route
- Lazy loading components
- Optimized images with Next.js Image
- Web Workers for heavy PDF operations (future enhancement)
- Bundle size under 2MB

## 🔒 Privacy & Security

### Client-Side Processing
All PDF operations happen in your browser:
- No files uploaded to servers
- Complete data privacy
- Works offline (after initial load)

### Limitations
- **PDF Encryption**: Client-side encryption has limitations. For enterprise-grade security, consider server-side processing.
- **Document Conversion**: True DOCX/XLSX/PPT conversion not available client-side. Use text extraction instead.

## 🐛 Known Issues & Limitations

1. **Large Files**: Files over 50MB may cause performance issues on slower devices
2. **Complex PDFs**: Some PDFs with advanced features may not process correctly
3. **Browser Support**: Works best on modern browsers (Chrome, Firefox, Safari, Edge)
4. **Password Protection**: Client-side encryption is basic. For production, use server-side solutions.

## 🤝 Contributing

### Development Workflow

```bash
# Create a new branch
git checkout -b feature/new-tool

# Make changes and test
npm run dev

# Build to ensure no errors
npm run build

# Commit and push
git commit -m "Add new tool"
git push origin feature/new-tool
```

### Adding New Tools

1. Create new page in `app/tools/[tool-name]/page.tsx`
2. Add PDF processing logic in `lib/pdf/`
3. Update navigation in `components/layout/Navbar.tsx`
4. Add tool card in `components/home/FeatureGrid.tsx`

## 📄 License

This project is provided as-is for educational and commercial use.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- PDF processing by [pdf-lib](https://pdf-lib.js.org/) and [PDF.js](https://mozilla.github.io/pdf.js/)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)

## 📧 Support

For issues or questions:
- Open an issue on GitHub
- Contact: support@pdftoolkit.com

---

**Built with ❤️ for your documents**
