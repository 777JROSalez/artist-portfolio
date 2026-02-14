# High-End Artist Portfolio

A premium, modern portfolio website built with React, Vite, and Supabase. Features stunning visual design, smooth animations, and a responsive layout optimized for showcasing artistic work.

## 🚀 Tech Stack

- **React 19** - Modern UI library
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing
- **Supabase** - Backend and database
- **CSS3** - Custom styling with modern design patterns

## 📦 Local Development

### Prerequisites

- Node.js 18+ and npm
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd high-end-artist-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🌐 Deployment

This portfolio is configured for deployment on multiple platforms. Choose the one that best fits your needs:

### Option 1: Vercel (Recommended)

**Why Vercel?** Zero-config deployment, automatic HTTPS, global CDN, and perfect for Vite apps.

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and import your repository
4. Add environment variables in project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click "Deploy"

Your site will be live at `your-project.vercel.app` (custom domains supported).

### Option 2: Netlify

**Why Netlify?** Great for static sites, easy continuous deployment, and excellent build tools.

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Netlify will auto-detect build settings from `netlify.toml`
6. Add environment variables in site settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy site"

Your site will be live at `your-site.netlify.app` (custom domains supported).

### Option 3: GitHub Pages

**Why GitHub Pages?** Free hosting directly from your GitHub repository.

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Under "Build and deployment", select "GitHub Actions"
4. Add repository secrets (Settings → Secrets and variables → Actions):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Push to `main` branch to trigger deployment

Your site will be live at `https://yourusername.github.io/repository-name`

**Note:** For GitHub Pages, you may need to update `vite.config.js` with the correct base path:
```js
export default defineConfig({
  base: '/repository-name/',
  // ... rest of config
})
```

## 🔐 Environment Variables

The following environment variables are required for the portfolio to function:

| Variable | Description | Where to find |
|----------|-------------|---------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Supabase Dashboard → Settings → API |

**Important:** Never commit `.env` files to git. They are already included in `.gitignore`.

## 📁 Project Structure

```
high-end-artist-portfolio/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── .github/
│   └── workflows/      # GitHub Actions (for GitHub Pages)
├── vercel.json         # Vercel configuration
├── netlify.toml        # Netlify configuration
└── vite.config.js      # Vite configuration
```

## 🎨 Features

- Premium, modern design aesthetic
- Smooth animations and transitions
- Fully responsive layout
- Optimized performance
- SEO-friendly with semantic HTML5
- Dark mode support
- Fast page loads with Vite

## 📝 License

This project is private and proprietary.

## 🤝 Support

For issues or questions, please open an issue in the GitHub repository.
