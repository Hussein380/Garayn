# Quantro - Professional Web Development Portfolio

A modern, professional website showcasing custom web development services and projects.

## 🚀 Performance Optimizations Applied

### 1. **Particle Background Optimization**

- Limited particle count (20-50 max)
- Debounced resize events
- Memoized color calculations
- Reduced animation complexity

### 2. **Image Optimization**

- Use Next.js Image component for automatic optimization
- Implement lazy loading for images
- Use WebP format when possible

### 3. **Font Loading**

- Google Fonts with `display=swap`
- Preloaded critical fonts
- Optimized font weights

### 4. **Component Optimization**

- Lazy load non-critical components
- Memoized expensive calculations
- Reduced re-renders with proper dependencies

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

1. **Push to GitHub:**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/quantro-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Connect your GitHub account
   - Import your repository
   - Vercel will automatically detect Next.js and deploy

### Option 2: Netlify

1. **Push to GitHub** (same as above)
2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub account
   - Import your repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

### Option 3: Manual Deployment

1. **Build the project:**

   ```bash
   npm run build
   npm start
   ```

2. **Upload files to your hosting provider**

## 📁 Project Structure

```
quantro-portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── providers.tsx      # Theme and session providers
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components (Navbar, Footer)
│   └── sections/         # Page sections
├── lib/                  # Utility functions
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## 🎨 Features

- **Dark/Light Mode**: Smooth theme switching
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, professional design
- **Performance Optimized**: Fast loading times
- **SEO Ready**: Meta tags and structured data
- **Accessibility**: WCAG compliant

## 🔧 Environment Variables

Create a `.env.local` file:

```env
# NextAuth.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Firebase (if using)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key
```

## 📊 Performance Monitoring

### Lighthouse Scores to Target:

- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 95+

### Optimization Tips:

1. **Images**: Use WebP format, implement lazy loading
2. **Fonts**: Preload critical fonts, use `display=swap`
3. **JavaScript**: Code splitting, tree shaking
4. **CSS**: Purge unused styles, minimize
5. **Caching**: Implement proper cache headers

## 🚀 Quick Deploy Commands

### For GitHub + Vercel:

```bash
# Initialize git and push to GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/quantro-portfolio.git
git push -u origin main

# Then deploy on Vercel (web interface)
```

### For direct deployment:

```bash
# Build and start
npm run build
npm start
```

## 📞 Support

For deployment issues or questions:

1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Vercel deployment guide](https://vercel.com/docs)
3. Ensure all environment variables are set correctly

---

**Built with Next.js, TypeScript, and Tailwind CSS**
