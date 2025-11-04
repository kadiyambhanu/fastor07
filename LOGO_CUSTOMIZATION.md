# 🎨 Logo Customization Guide

## Current Setup

The application currently uses placeholder images for icons and an SVG-based logo embedded in the code. This guide will help you replace them with actual Fastor branding.

---

## 🖼️ Files to Replace

### 1. PWA Icons

Replace these placeholder files with actual Fastor icons:

```
public/
├── icon-192.png    (192x192 pixels)
├── icon-512.png    (512x512 pixels)
└── fastor-logo.png (Any size, used for superimposing)
```

#### Requirements
- **Format**: PNG with transparency
- **Sizes**: 
  - `icon-192.png`: 192x192 pixels (required for PWA)
  - `icon-512.png`: 512x512 pixels (required for PWA)
  - `fastor-logo.png`: Recommended 200x200 to 500x500 pixels

#### How to Create
1. Use your Fastor logo
2. Create square versions (1:1 aspect ratio)
3. Export as PNG with transparent background
4. Save with exact filenames above

---

## 🎯 Option 1: Use Fastor Logo File

### Step 1: Add Logo to Public Folder
Place your Fastor logo in the `public/` folder:
```
public/fastor-logo.png
```

### Step 2: Update RestaurantDetail.jsx
Replace the base64 logo with your file:

```javascript
// Find this line in src/pages/RestaurantDetail.jsx (around line 20)
const fastorLogoBase64 = 'data:image/svg+xml;base64,...';

// Replace with:
const fastorLogoPath = '/fastor-logo.png';

// Then update the logo loading (around line 50)
// Change from:
logoImg.src = fastorLogoBase64;

// To:
logoImg.src = fastorLogoPath;
```

---

## 🎯 Option 2: Use Base64 Encoded Logo

If you prefer to embed the logo directly in the code:

### Step 1: Convert Logo to Base64
```bash
# On Linux/Mac
base64 fastor-logo.png | tr -d '\n' > logo-base64.txt

# On Windows (PowerShell)
[Convert]::ToBase64String([IO.File]::ReadAllBytes("fastor-logo.png")) | Out-File logo-base64.txt
```

Or use an online tool: https://www.base64-image.de/

### Step 2: Update the Code
```javascript
// In src/pages/RestaurantDetail.jsx
const fastorLogoBase64 = 'data:image/png;base64,YOUR_BASE64_STRING_HERE';
```

---

## 🎯 Option 3: Use SVG Logo

If you have an SVG version of the Fastor logo (recommended for quality):

### Step 1: Add SVG to Public Folder
```
public/fastor-logo.svg
```

### Step 2: Update RestaurantDetail.jsx
```javascript
const fastorLogoPath = '/fastor-logo.svg';
logoImg.src = fastorLogoPath;
```

### Benefits of SVG
- ✅ Scales perfectly at any size
- ✅ Smaller file size
- ✅ No quality loss
- ✅ Faster loading

---

## 🎨 Customizing Logo Size

### Change Logo Size on Canvas

In `src/pages/RestaurantDetail.jsx`, find and modify:

```javascript
// Current size
const logoSize = 120;

// Change to your preferred size (in pixels)
const logoSize = 150;  // Larger
const logoSize = 100;  // Smaller
```

### Responsive Logo Size

For different canvas sizes:

```javascript
// Calculate size based on canvas
const logoSize = canvas.width * 0.2;  // 20% of canvas width

// Or based on screen size
const logoSize = window.innerWidth < 768 ? 100 : 150;
```

---

## 🎨 Logo Transparency and Effects

### Add Shadow to Logo

```javascript
// After drawing restaurant image, before drawing logo
ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
ctx.shadowBlur = 10;
ctx.shadowOffsetX = 5;
ctx.shadowOffsetY = 5;

// Draw logo
ctx.drawImage(logoImg, x, y, logoSize, logoSize);

// Reset shadow
ctx.shadowColor = 'transparent';
```

### Add Border/Frame to Logo

```javascript
// Draw logo
ctx.drawImage(logoImg, x, y, logoSize, logoSize);

// Add border
ctx.strokeStyle = '#ffffff';
ctx.lineWidth = 3;
ctx.strokeRect(x, y, logoSize, logoSize);
```

### Adjust Logo Opacity

```javascript
// Set opacity (0.0 to 1.0)
ctx.globalAlpha = 0.8;

// Draw logo
ctx.drawImage(logoImg, x, y, logoSize, logoSize);

// Reset opacity
ctx.globalAlpha = 1.0;
```

---

## 🎨 Multiple Logo Options

Allow users to choose from multiple logos:

### Step 1: Add Multiple Logos
```
public/
├── fastor-logo-1.png
├── fastor-logo-2.png
└── fastor-logo-3.png
```

### Step 2: Update Component

```javascript
// Add state for logo selection
const [selectedLogo, setSelectedLogo] = useState('/fastor-logo-1.png');

// Logo options
const logoOptions = [
  { id: 1, path: '/fastor-logo-1.png', name: 'Classic' },
  { id: 2, path: '/fastor-logo-2.png', name: 'Modern' },
  { id: 3, path: '/fastor-logo-3.png', name: 'Minimal' },
];

// Load selected logo
logoImg.src = selectedLogo;

// Add UI for selection
<div className="flex gap-2 mb-4">
  {logoOptions.map(option => (
    <button
      key={option.id}
      onClick={() => setSelectedLogo(option.path)}
      className={`px-4 py-2 rounded ${
        selectedLogo === option.path ? 'bg-blue-600 text-white' : 'bg-gray-200'
      }`}
    >
      {option.name}
    </button>
  ))}
</div>
```

---

## 🎨 PWA Icons Best Practices

### Design Guidelines

1. **Square Format**: Icons must be square (1:1 ratio)
2. **Safe Zone**: Keep important elements in the center 80%
3. **Transparency**: Use transparent background
4. **Simplicity**: Keep design simple and recognizable at small sizes
5. **Colors**: Use brand colors

### Recommended Sizes

```json
{
  "icons": [
    { "src": "/icon-72.png", "sizes": "72x72" },
    { "src": "/icon-96.png", "sizes": "96x96" },
    { "src": "/icon-128.png", "sizes": "128x128" },
    { "src": "/icon-144.png", "sizes": "144x144" },
    { "src": "/icon-152.png", "sizes": "152x152" },
    { "src": "/icon-192.png", "sizes": "192x192" },
    { "src": "/icon-384.png", "sizes": "384x384" },
    { "src": "/icon-512.png", "sizes": "512x512" }
  ]
}
```

Update `public/manifest.json` if you add more sizes.

---

## 🎨 Generating Icons Automatically

### Option 1: Using Online Tools

- [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator)
- [Real Favicon Generator](https://realfavicongenerator.net/)
- [App Icon Generator](https://www.appicon.co/)

Upload your Fastor logo and download all required sizes.

### Option 2: Using CLI Tool

```bash
# Install PWA Asset Generator
npm install -g pwa-asset-generator

# Generate icons
pwa-asset-generator fastor-logo.png ./public --icon-only
```

---

## 🎨 Testing Your Logo

### Visual Check
1. Start dev server: `npm run dev`
2. Go to restaurant detail page
3. Check logo appearance on canvas
4. Test drag and drop
5. Test share functionality

### PWA Icon Check
1. Build the app: `npm run build`
2. Deploy or use `npm run preview`
3. Test installation on mobile
4. Check home screen icon
5. Verify splash screen

---

## 🖼️ Logo Placement Options

### Corners

```javascript
// Top-left corner
const x = 10;
const y = 10;

// Top-right corner
const x = canvas.width - logoSize - 10;
const y = 10;

// Bottom-left corner
const x = 10;
const y = canvas.height - logoSize - 10;

// Bottom-right corner
const x = canvas.width - logoSize - 10;
const y = canvas.height - logoSize - 10;
```

### Custom Positions

```javascript
// One-third from top and left
const x = canvas.width / 3;
const y = canvas.height / 3;

// Golden ratio position
const x = canvas.width * 0.618;
const y = canvas.height * 0.382;
```

---

## 🎨 Quick Start Checklist

- [ ] Obtain Fastor logo files (PNG/SVG)
- [ ] Create 192x192 icon
- [ ] Create 512x512 icon
- [ ] Place files in `public/` folder
- [ ] Update `RestaurantDetail.jsx` with logo path
- [ ] Test logo appearance on canvas
- [ ] Test drag and drop functionality
- [ ] Test sharing
- [ ] Build and deploy
- [ ] Test PWA installation

---

## 💡 Tips

1. **Use SVG** for best quality and flexibility
2. **Transparent Background** works best for overlay
3. **High Contrast** ensures logo is visible on any image
4. **Test Different Images** to ensure logo looks good everywhere
5. **Consider Adding Border** or shadow for better visibility
6. **Optimize File Size** to improve loading speed

---

## 🐛 Troubleshooting

### Logo Not Appearing
- Check file path is correct
- Ensure file exists in `public/` folder
- Check browser console for errors
- Verify image format is supported

### Logo Looks Pixelated
- Use higher resolution source image
- Consider using SVG instead
- Increase logo size in code

### Logo Too Large/Small
- Adjust `logoSize` variable
- Make it responsive based on canvas size
- Test on different screen sizes

### CORS Error
- Ensure logo is in `public/` folder
- Don't hotlink from external domains
- Use relative paths (e.g., `/fastor-logo.png`)

---

## 📚 Additional Resources

- [Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [PWA Icon Guidelines](https://web.dev/add-manifest/)
- [Image Optimization](https://web.dev/fast/#optimize-your-images)
- [SVG Optimization](https://jakearchibald.github.io/svgomg/)

---

**Need Help?** Check the main README.md or other documentation files.

**Happy Customizing! 🎨**

