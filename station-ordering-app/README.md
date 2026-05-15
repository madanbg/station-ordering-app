# Station Ordering & Disorder Analysis UI

A professional dark-themed React application for analyzing and sorting station identifiers based on ASCII values, with inversion count calculation and dependency matrix analysis.

## 🎯 Features

### Level 1: Station Ordering
- ✅ Input stations as comma-separated values
- ✅ Real-time ASCII value calculation
- ✅ Original vs Sorted order display (side-by-side)
- ✅ Visual ASCII breakdown grid
- ✅ Inversion count calculation
- ✅ Export results as text file
- ✅ Responsive dark theme UI

### Level 2: Dependency Matrix
- 📊 Sorted station layout reference
- 🔄 Dependency analysis preview
- 📈 Summary table with displacement info
- 🎯 Next steps guidance

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Extract the project**
   ```bash
   unzip station-ordering-app.zip
   cd station-ordering-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
station-ordering-app/
├── src/
│   ├── components/
│   │   ├── StationOrderingUI.jsx      # Main component
│   │   ├── Level1View.jsx             # Level 1 view
│   │   ├── Level2View.jsx             # Level 2 view
│   │   ├── StationCard.jsx            # Station display
│   │   ├── StationInput.jsx           # Input form
│   │   ├── ASCIIBreakdown.jsx         # ASCII calculations
│   │   └── AnalysisPanel.jsx          # Analysis display
│   ├── utils/
│   │   └── calculations.js            # Utility functions
│   ├── App.jsx                        # Main app component
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Global styles
├── index.html                         # HTML template
├── package.json                       # Dependencies
├── vite.config.js                     # Vite config
├── tailwind.config.js                 # Tailwind config
├── postcss.config.js                  # PostCSS config
└── README.md                          # This file
```

## 💻 Usage

### Input Stations
1. Enter station IDs as comma-separated values in the textarea
2. Each station ID must be exactly 2 characters (e.g., "QA", "FM")
3. Click "Load" to process the stations

**Example Input:**
```
QA,FM,BT,HX,DP,AK,RC,LM,ZF,KN,PE,CU,SJ,VG
```

### View Results
- **Original Order**: Shows stations in input order with their ASCII values
- **Sorted Order**: Shows stations sorted by ascending ASCII values
- **ASCII Calculation**: Grid showing the calculation breakdown (char1 + char2)
- **Analysis**: Displays inversion count and system status

### Export Results
Click "Export" to download a text file with:
- Original station list with values
- Sorted station list with values
- Total inversion count

### Navigate Levels
- **Next Level**: Proceed to Level 2 (Dependency Matrix Analysis)
- **Back**: Return to Level 1 from Level 2

## 🎨 Theming

The application uses a professional dark theme with:
- **Primary Background**: Slate 950
- **Secondary Background**: Slate 800-900
- **Primary Color**: Blue 400
- **Success Color**: Emerald 400
- **Danger Color**: Red 400
- **Accent Color**: Purple 400

Customize colors in `tailwind.config.js` and `src/index.css`

## 🔧 Customization

### Change Default Stations
Edit `src/components/StationOrderingUI.jsx`:
```javascript
const DEFAULT_STATIONS = ['QA', 'FM', 'BT', ...] // Modify here
```

### Modify Theme Colors
Edit `tailwind.config.js`:
```javascript
extend: {
  colors: {
    slate: {
      950: '#0f172a', // Primary bg
      900: '#0f172a', // Secondary bg
    }
  }
}
```

### Add New Features
1. Create new component in `src/components/`
2. Create hooks in `src/hooks/` if needed
3. Add utilities in `src/utils/`
4. Import and use in main components

## 📝 Algorithm Details

### ASCII Value Calculation
```
Value = ASCII(letter₁) + ASCII(letter₂)
Example: "QA" = 81 + 65 = 146
```

### Inversion Count
Measures disorder in the sequence:
```
Inversion: i < j but value[i] > value[j]
Count: Total number of such pairs
```

## 🛠️ Tech Stack

- **React 18**: UI framework
- **Vite**: Build tool & dev server
- **Tailwind CSS**: Utility-first CSS
- **Lucide React**: Icons
- **PostCSS**: CSS processing

## 📦 Available Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3001
```

**Clear cache:**
```bash
rm -rf node_modules
npm install
```

**Build errors?**
```bash
npm run build -- --force
```

## 📄 License

This project is provided as-is for educational purposes.

## 👨‍💻 Author Notes

This UI is designed for:
- CSE students learning data structures and algorithms
- Problem-solving visualization
- Interactive learning of sorting concepts
- Campus placement interview preparation

Perfect for competitive programming and algorithmic problem-solving!

## 🤝 Support

For issues or suggestions, refer to the component structure and documentation above.

---

**Happy Coding! 🚀**
