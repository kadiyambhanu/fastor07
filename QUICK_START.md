# 🚀 Quick Start Guide - Fastor Restaurant App

## ✅ Setup Complete!

Your Progressive Web Application has been successfully set up with all required features.

## 🎯 What's Been Implemented

### ✅ Core Features
1. **Login System** - Mobile number input with country code selection
2. **OTP Verification** - Use hardcoded OTP: `123456`
3. **Restaurant List** - Browse 8 mock restaurants with beautiful UI
4. **Image Superimposing** - Canvas-based logo overlay on restaurant images
5. **Web Share API** - Share superimposed images directly from browser
6. **PWA Support** - Service worker and manifest for installable app

### 🎉 Bonus Feature Implemented
7. **Draggable Logo** - Drag and drop the Fastor logo anywhere on the image!

## 🏃‍♂️ How to Run

### Start Development Server
```bash
npm run dev
```

The app will be available at: `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

## 📱 Testing the App

### Step 1: Login
1. Open `http://localhost:5173`
2. Enter any 10-digit mobile number (e.g., `9876543210`)
3. Click "Send OTP"

### Step 2: OTP Verification
1. Enter OTP: `123456`
2. Click "Verify OTP"

### Step 3: Browse Restaurants
1. You'll see a grid of 8 restaurants
2. Click on any restaurant card

### Step 4: Superimpose & Share
1. The restaurant image appears with Fastor logo in the center
2. **Drag the logo** to reposition it (Bonus Feature!)
3. Click "Share Image" to use Web Share API
4. Click "Download" to save the image
5. Click "Reset Position" to center the logo

## 🎨 Features Overview

### Authentication System
- **Route Protection**: Unauthorized users redirected to login
- **Session Management**: Uses localStorage
- **Mobile Validation**: 10-digit number required
- **OTP**: Hardcoded as `123456`

### Restaurant Discovery
- **Mock REST API**: Simulated network delay
- **8 Restaurants**: Different cuisines and ratings
- **Responsive Grid**: 1-4 columns based on screen size
- **Beautiful Cards**: Images, ratings, addresses

### Image Manipulation
- **HTML Canvas API**: For image superimposing
- **CORS Handling**: Cross-origin image support
- **Real-time Rendering**: Updates as you drag
- **Logo Positioning**: Drag anywhere on image

### PWA Capabilities
- **Web Share API**: Native sharing on mobile
- **Service Worker**: Caches for offline support
- **Manifest**: Installable as app
- **Download Fallback**: If sharing not supported

## 🔧 Technical Details

### Project Structure
```
src/
├── api/
│   ├── mockData.js          # 8 mock restaurants
│   └── apiService.js        # Simulated API calls
├── components/
│   ├── Header.jsx           # Navigation with logout
│   ├── InputField.jsx       # Reusable form input
│   └── RestaurantCard.jsx   # Restaurant card component
├── pages/
│   ├── Login.jsx            # Mobile number entry
│   ├── Otp.jsx              # OTP verification
│   ├── RestaurantList.jsx   # Restaurant grid
│   └── RestaurantDetail.jsx # Canvas & sharing
├── App.jsx                  # Router setup
└── main.jsx                 # Entry point + SW registration
```

### Key Technologies
- **React 18** - Functional components & hooks
- **React Router v6** - Navigation & protected routes
- **Tailwind CSS** - Modern, responsive styling
- **Canvas API** - Image manipulation
- **Web Share API** - Native sharing
- **Service Workers** - PWA offline support

## 🎨 UI/UX Features

- **Gradient Backgrounds**: Blue to purple theme
- **Smooth Animations**: Hover effects & transitions
- **Loading States**: Spinners for async operations
- **Error Handling**: User-friendly messages
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Semantic HTML

## 📝 Important Notes

### Web Share API
- **HTTPS Required**: Works on localhost or HTTPS
- **Browser Support**: Chrome, Safari (mobile)
- **Fallback**: Download button provided

### Canvas CORS
- Images from Unsplash have CORS enabled
- Logo is embedded as base64
- Set `crossOrigin = "Anonymous"` for external images

### PWA Installation
- Chrome: Click install prompt in address bar
- iOS: Add to Home Screen from Safari share menu

### Mobile Testing
For full PWA experience:
1. Deploy to hosting (Vercel, Netlify)
2. Access via HTTPS
3. Test on actual mobile device

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill the process using port 5173
# Or Vite will auto-assign another port
```

### Images Not Loading
- Check internet connection (using Unsplash)
- Check browser console for CORS errors

### Share Not Working
- Ensure HTTPS (or localhost)
- Try on mobile Chrome/Safari
- Use Download as fallback

### Canvas Blank
- Wait for images to load (spinner shows)
- Check browser console for errors

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages
Update `vite.config.js`:
```javascript
export default {
  base: '/fastor07/',
}
```

## 📦 Package.json Scripts

```json
{
  "dev": "vite",              // Development server
  "build": "vite build",      // Production build
  "preview": "vite preview",  // Preview production build
  "lint": "eslint ."          // Lint code
}
```

## 🔐 Test Credentials

- **Mobile**: Any 10-digit number (e.g., 9876543210)
- **OTP**: `123456` (hardcoded)

## 📱 Mock Restaurants

The app includes 8 restaurants:
1. Gourmet Bistro (Italian) - 4.5⭐
2. Spice Junction (Indian) - 4.3⭐
3. Sushi Palace (Japanese) - 4.7⭐
4. The Burger Hub (American) - 4.2⭐
5. Dragon Wok (Chinese) - 4.6⭐
6. Mediterranean Delight (Mediterranean) - 4.4⭐
7. Taco Fiesta (Mexican) - 4.1⭐
8. French Corner (French) - 4.8⭐

## 🎯 Assignment Checklist

- ✅ Login with mobile number
- ✅ OTP verification (123456)
- ✅ REST API simulation for restaurants
- ✅ Restaurant listing with cards
- ✅ Canvas-based image superimposing
- ✅ Fastor logo in center of image
- ✅ Web Share API integration
- ✅ PWA capabilities (manifest + service worker)
- ✅ **BONUS**: Draggable logo repositioning
- ✅ Modern UI with Tailwind CSS
- ✅ Responsive design
- ✅ Loading & error states

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js` or use Tailwind classes:
- Primary: `blue-600`
- Secondary: `purple-600`
- Accent: `pink-500`

### Add More Restaurants
Edit `src/api/mockData.js`:
```javascript
export const mockRestaurants = [
  {
    id: '109',
    name: 'Your Restaurant',
    rating: 5.0,
    address: 'Your Address',
    cuisine: 'Your Cuisine',
    imageURL: 'https://your-image-url',
  },
  // ... more restaurants
];
```

### Replace Fastor Logo
1. Replace `public/fastor-logo.png` with your logo
2. Or update the base64 string in `RestaurantDetail.jsx`

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)

## 🎉 You're All Set!

Run `npm run dev` and start exploring the application!

---

**Need Help?** Check the main `README.md` for detailed documentation.

**Built for Fastor Assignment** 🚀

