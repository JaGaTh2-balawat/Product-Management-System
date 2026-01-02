# Product Management System

A modern, responsive product management application built with React.

## Features

✅ **Product List Display**
- Grid View (Card Layout)
- List View (Table Layout)
- Toggle between views seamlessly

✅ **Real-time Search**
- Search products by name
- 500ms debounce implementation
- Instant results

✅ **Add & Edit Products**
- Complete form validation
- Required fields: Name, Price, Category
- Optional fields: Stock, Description
- Real-time error messages

✅ **Pagination**
- 6 items per page
- Easy navigation controls
- Page number indicators

✅ **Modern UI/UX**
- Beautiful gradient design
- Fully responsive
- Smooth animations
- Professional color scheme

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Create Project**
```bash
   npx create-react-app product-management-system
   cd product-management-system
```

2. **Install Dependencies**
```bash
   npm install lucide-react
```

3. **Replace Files**
   - Replace `src/App.jsx` with the provided code
   - Replace `src/index.css` with the provided code
   - Update `package.json` if needed

4. **Run Development Server**
```bash
   npm start
```
   The app will open at `http://localhost:3000`

5. **Build for Production**
```bash
   npm run build
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click "Deploy"

### Deploy to Netlify

1. Build the project: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Drag and drop the `build` folder

## Technologies Used

- React 18
- Lucide React (Icons)
- Tailwind CSS
- Modern JavaScript (ES6+)

## Author

Created for Grey Scientific Labs Interview Assignment

## License

MIT