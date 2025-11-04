# Fastor Restaurant Discovery App 🍽️

A Progressive Web Application (PWA) built with React.js that allows users to discover restaurants and create shareable images with the Fastor logo superimposed on restaurant photos.

## 🌟 Features

### Core Features
1. **Authentication System**
   - Mobile number input with country code selection
   - OTP verification (use `123456` as the OTP)
   - Session management with localStorage

2. **Restaurant Discovery**
   - Browse a list of nearby restaurants
   - View restaurant details including rating, cuisine, and address
   - Responsive card-based UI

3. **Image Superimposing**
   - Canvas-based image manipulation
   - Fastor logo overlay on restaurant images
   - Real-time rendering

4. **PWA Capabilities**
   - Web Share API for sharing images
   - Service Worker for offline functionality
   - Installable as a native app

### 🎯 Bonus Feature
- **Draggable Logo Positioning**: Users can drag and drop the Fastor logo anywhere on the restaurant image before sharing!

## 🛠️ Tech Stack

- **Frontend Framework**: React.js (Vite)
- **Routing**: react-router-dom
- **Styling**: Tailwind CSS
- **Image Manipulation**: HTML Canvas API
- **PWA**: Web Share API, Service Workers
- **State Management**: React Hooks (useState, useEffect)

## 📁 Project Structure

```
fastor07/
├── public/
│   ├── fastor-logo.png          # Fastor logo for superimposing
│   ├── icon-192.png             # PWA icon (192x192)
│   ├── icon-512.png             # PWA icon (512x512)
│   ├── manifest.json            # PWA manifest
│   └── service-worker.js        # Service worker for offline support
├── src/
│   ├── api/
│   │   ├── mockData.js          # Mock restaurant data
│   │   └── apiService.js        # API service functions
│   ├── components/
│   │   ├── Header.jsx           # Navigation header
│   │   ├── InputField.jsx       # Reusable input component
│   │   └── RestaurantCard.jsx   # Restaurant card component
│   ├── pages/
│   │   ├── Login.jsx            # Mobile number input page
│   │   ├── Otp.jsx              # OTP verification page
│   │   ├── RestaurantList.jsx   # Restaurant listing page
│   │   └── RestaurantDetail.jsx # Image superimposing page
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind CSS imports
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd fastor07
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📱 How to Use

### 1. Login Flow
- Enter a 10-digit mobile number
- Click "Send OTP"
- Enter OTP: `123456`
- Click "Verify OTP"

### 2. Browse Restaurants
- View the list of restaurants with ratings and addresses
- Click on any restaurant card to view details

### 3. Superimpose & Share
- On the detail page, you'll see the restaurant image with the Fastor logo overlaid
- **Bonus**: Drag the logo to reposition it anywhere on the image
- Click "Share Image" to share via the Web Share API
- Click "Download" to save the image locally
- Click "Reset Position" to center the logo again

## 🔑 Key Functionalities Explained

### Authentication
The app uses a simple authentication flow with localStorage:
- Mobile number is validated (10 digits)
- OTP is hardcoded as `123456` for demonstration
- `isAuthenticated` flag is stored in localStorage

### Canvas Image Superimposing
```javascript
// Load images
const restaurantImg = new Image();
const logoImg = new Image();

// Draw restaurant image
ctx.drawImage(restaurantImg, 0, 0, canvas.width, canvas.height);

// Superimpose logo
ctx.drawImage(logoImg, x, y, logoSize, logoSize);
```

### Web Share API
```javascript
const blob = await new Promise(resolve => 
  canvas.toBlob(resolve, 'image/png')
);
const file = new File([blob], 'restaurant.png', { type: 'image/png' });

await navigator.share({
  files: [file],
  title: 'Check out this restaurant!',
  text: 'Superimposed with Fastor logo'
});
```

### Drag & Drop Feature
The bonus feature allows users to:
- Click and hold the logo
- Drag it to any position
- Logo stays within canvas bounds
- Works on both desktop (mouse) and mobile (touch)

## 🌐 PWA Features

### Installation
- Visit the app on a mobile device or Chrome desktop
- Look for the "Install" prompt in the address bar
- The app can be installed and run like a native app

### Offline Support
- Service worker caches essential files
- App shell loads even when offline
- Images may require internet connection

### Web Share API
- Share images directly from the browser
- Works on supported browsers (Chrome, Safari on mobile)
- Falls back to download if sharing is not supported

## 📝 Mock Data

The app includes 8 mock restaurants with:
- Unique IDs
- Names and cuisine types
- Ratings
- Addresses
- Image URLs (from Unsplash)

## 🎨 UI/UX Highlights

- **Modern Gradient Design**: Blue to purple gradients throughout
- **Responsive Layout**: Works on all screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Loading States**: Spinners and skeleton screens
- **Error Handling**: User-friendly error messages
- **Accessibility**: Semantic HTML and ARIA labels

## 🔧 Configuration Files

### Tailwind CSS (`tailwind.config.js`)
Configured to scan all JSX/TSX files for class names.

### Vite Config (`vite.config.js`)
Standard React configuration with Vite.

### PWA Manifest (`public/manifest.json`)
Defines app name, icons, theme colors, and display mode.

## 🐛 Troubleshooting

### Web Share API Not Working
- Ensure you're using HTTPS (or localhost)
- Web Share API is only available in secure contexts
- Try on a mobile device or updated Chrome browser

### Images Not Loading
- Check CORS settings for external images
- Images use Unsplash URLs which should work
- Replace with your own images if needed

### Canvas Issues
- Ensure images are fully loaded before drawing
- Check browser console for errors
- Canvas requires proper CORS handling for external images

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "tailwindcss": "^3.x",
  "autoprefixer": "^10.x",
  "postcss": "^8.x"
}
```

## 🚀 Deployment

### Vercel
```bash
npm run build
# Deploy the 'dist' folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the 'dist' folder to Netlify
```

### GitHub Pages
Add to `vite.config.js`:
```javascript
export default {
  base: '/fastor07/',
  // ... other config
}
```

## 📄 License

This project is created for the Fastor React.js Assignment.

## 🙏 Acknowledgments

- Restaurant images from [Unsplash](https://unsplash.com)
- Icons from [Heroicons](https://heroicons.com)
- Built with [Vite](https://vitejs.dev) and [React](https://react.dev)

## 👨‍💻 Developer Notes

### Key Implementation Details

1. **Authentication Flow**: Uses React Router for navigation between login, OTP, and protected routes.

2. **Canvas Implementation**: Loads images asynchronously, handles CORS, and redraws on logo position changes.

3. **Drag & Drop**: Tracks mouse/touch events, calculates offsets, and constrains logo within canvas bounds.

4. **PWA Setup**: Service worker caches static assets, manifest enables installation, Web Share API enables native sharing.

### Future Enhancements

- Real backend API integration
- User authentication with JWT
- Persistent user sessions
- More logo customization options (size, opacity)
- Multiple logo selection
- Filters and effects on images
- Social media integration
- Restaurant reviews and ratings

---

**Built with ❤️ for Fastor**
