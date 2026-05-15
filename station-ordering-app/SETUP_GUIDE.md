# 🚀 Complete Setup Guide - Station Ordering App

## Step 1: Extract the Project

```bash
# Extract zip file
unzip station-ordering-app.zip

# Navigate to project
cd station-ordering-app

# List files to verify extraction
ls -la
```

**You should see:**
- `src/` - Source code
- `public/` - Static files
- `package.json` - Dependencies
- `README.md` - Documentation

---

## Step 2: Install Node.js (if not installed)

### For Windows
1. Visit: https://nodejs.org/
2. Download LTS version
3. Run installer and follow steps
4. Verify installation:
```bash
node --version
npm --version
```

### For macOS
```bash
# Using Homebrew (recommended)
brew install node

# Verify
node --version
npm --version
```

### For Linux (Ubuntu/Debian)
```bash
# Update package manager
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Verify
node --version
npm --version
```

---

## Step 3: Install Dependencies

```bash
# Inside project directory
npm install

# This will install:
# - React 18
# - Vite (build tool)
# - Tailwind CSS
# - Lucide React (icons)
# - PostCSS & AutoPrefixer
```

**Installation takes 2-5 minutes depending on internet speed.**

---

## Step 4: Start Development Server

```bash
# Start dev server
npm run dev

# Output will show:
# ➜  Local:   http://localhost:3000/
# ➜  press h to show help
```

The app will automatically open in your browser at `http://localhost:3000`

---

## Step 5: Test the Application

### Default Test
1. The app loads with default stations (QA, FM, BT, HX, DP, AK, RC, LM, ZF, KN, PE, CU, SJ, VG)
2. You see:
   - Original order (left column)
   - Sorted order (right column)
   - ASCII calculations
   - Inversion count: **25**

### Custom Test
1. Clear the textarea
2. Enter: `ZA,YB,XC,WD,VE`
3. Click "Load"
4. Observe calculations update in real-time

### Export Test
1. Click "Export Results" button
2. File `station-analysis-level1.txt` downloads
3. Open file to verify data

### Level Navigation
1. Click "Next Level" button
2. See Level 2 preview with dependency matrix info
3. Click "Back" to return to Level 1

---

## Step 6: Build for Production

```bash
# Create optimized production build
npm run build

# Output in dist/ folder
# Ready to deploy!

# Preview production build
npm run preview
```

---

## 📂 Project Files Explanation

```
station-ordering-app/
├── src/
│   ├── components/              # React components
│   │   ├── StationOrderingUI.jsx    # Main container (state management)
│   │   ├── Level1View.jsx           # Level 1 UI
│   │   ├── Level2View.jsx           # Level 2 UI
│   │   ├── StationCard.jsx          # Station display card
│   │   ├── StationInput.jsx         # Input form & stats
│   │   ├── ASCIIBreakdown.jsx       # ASCII grid
│   │   └── AnalysisPanel.jsx        # Results panel
│   │
│   ├── utils/
│   │   └── calculations.js      # Math & logic functions
│   │
│   ├── App.jsx                  # App wrapper
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
│
├── index.html                   # HTML template
├── package.json                 # Dependencies & scripts
├── vite.config.js              # Vite settings
├── tailwind.config.js          # Tailwind customization
├── postcss.config.js           # CSS processing
├── README.md                   # Full documentation
├── SETUP_GUIDE.md              # This file
└── .gitignore                  # Git exclusions
```

---

## 🎨 Customization Examples

### Change Default Stations

File: `src/components/StationOrderingUI.jsx`

```javascript
// Line ~15
const DEFAULT_STATIONS = ['AA', 'BB', 'CC', 'DD']  // Change this
```

### Change Primary Color (Blue → Green)

File: `tailwind.config.js`

```javascript
// Find this section and modify
extend: {
  colors: {
    primary: '#10b981', // Emerald instead of blue
  }
}
```

### Change Font

File: `index.html`

```html
<!-- Change font imports -->
<link href="https://fonts.googleapis.com/css2?family=YOURFONT&display=swap" rel="stylesheet">
```

### Add Dark Mode Toggle

File: `src/components/StationOrderingUI.jsx`

```javascript
const [darkMode, setDarkMode] = useState(true)

return (
  <div className={darkMode ? 'dark' : 'light'}>
    {/* Add toggle button */}
  </div>
)
```

---

## 🐛 Common Issues & Solutions

### Issue: Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Issue: Module not found error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Styles not applying
```bash
# Restart dev server
# Stop: Ctrl+C
# Start: npm run dev
```

### Issue: npm: command not found
- Node.js not installed properly
- Restart terminal/command prompt
- Check Node.js path in system environment

### Issue: Slow performance
```bash
# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
```

---

## 📱 Responsive Design

The app is fully responsive:
- **Mobile** (< 640px): Single column layout, smaller fonts
- **Tablet** (640px - 1024px): 2-column layout
- **Desktop** (> 1024px): 3-column layout with full features

Test responsiveness:
```
Desktop: F12 → Device Toolbar → Select device
```

---

## 🔍 Debugging

### Enable Console Debugging
```javascript
// Add to any component
console.log('Variable name:', variableName)
```

View console:
```
Press F12 → Console tab → See logs
```

### Use React Developer Tools
1. Install Chrome extension: "React Developer Tools"
2. Open DevTools (F12)
3. Go to "Components" tab
4. Inspect component tree

---

## 📊 Performance Tips

1. **Lazy Load Components** - Import only when needed
2. **Memoize Calculations** - Use `useMemo` hook
3. **Optimize Re-renders** - Use `useCallback` hook
4. **Code Splitting** - Split large bundles

All already implemented in this project! ✅

---

## 🚀 Deployment Options

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Your app is live!
```

### Deploy to Netlify
```bash
# Build first
npm run build

# Drag & drop 'dist' folder to Netlify
# Or use Netlify CLI
npm i -g netlify-cli
netlify deploy
```

### Deploy to GitHub Pages
```bash
# Update vite.config.js
# base: '/repo-name/'

npm run build
# Upload 'dist' folder to GitHub
```

---

## 📚 Learning Resources

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Tailwind CSS**: https://tailwindcss.com
- **JavaScript**: https://javascript.info

---

## ✅ Checklist for Getting Started

- [ ] Node.js installed
- [ ] Project extracted
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Browser shows app at localhost:3000
- [ ] Can input stations
- [ ] Can see calculations
- [ ] Can export results
- [ ] Can navigate between levels

---

## 🎯 Next Steps

1. **Understand the Code**
   - Read `README.md`
   - Study `src/components/` structure
   - Review `src/utils/calculations.js`

2. **Customize**
   - Change colors in `tailwind.config.js`
   - Modify components in `src/components/`
   - Add new features in `src/utils/`

3. **Deploy**
   - Build: `npm run build`
   - Deploy to Vercel/Netlify/GitHub Pages

4. **Share**
   - GitHub repo
   - Live demo link
   - LinkedIn portfolio

---

## 💬 Support & Help

**If something doesn't work:**

1. Check error message in terminal/console
2. Search error message on Google
3. Check this guide for common issues
4. Verify all steps were followed

**Common Commands Reference:**

```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview build locally
```

---

## 🎉 You're All Set!

Your Station Ordering & Disorder Analysis app is ready to use!

**Need help?** Re-read the relevant section above or check the README.md file.

**Want to contribute?** Create features and share your improvements!

**Happy Coding! 🚀**

---

*Last Updated: 2024*
*Version: 1.0.0*
