# 🚀 Quick Start Guide - BluePixel

Get your BluePixel portfolio up and running in just 3 minutes!

## ⚡ Quick Setup

```bash
# Navigate to the project
cd bluepixel

# Install dependencies
npm install

# Start development server
npm run dev
```

That's it! Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 What You'll See

### 1. **Hero Section**
- Animated welcome with floating tech icons
- Clear call-to-action buttons
- Smooth scroll indicator

### 2. **Services Section**
- 6 beautifully animated service cards
- Hover effects with elevation
- Icon-based visual hierarchy

### 3. **Projects Portfolio**
- 6 example projects with descriptions
- Interactive cards with links
- Technology tags for each project

### 4. **Tech Stack Universe** ⭐ (Unique Feature!)
- **Interactive orbital visualization** of your tech stack
- Hover over orbiting tech nodes to see:
  - Technology name
  - Category
  - Expertise level (with progress bar)
- Stats sidebar with key metrics
- Continuous rotation animation

### 5. **Contact Section**
- Functional contact form with validation
- Contact information cards
- Social media links
- Professional design

## ✏️ First Steps to Customize

### 1. Update Company Info
Edit `app/components/Contact.tsx`:
```typescript
const contactInfo = [
  { icon: Mail, title: 'Email', value: 'YOUR_EMAIL@domain.com' },
  { icon: Phone, title: 'Phone', value: 'YOUR_PHONE' },
  { icon: MapPin, title: 'Location', value: 'YOUR_LOCATION' },
];
```

### 2. Add Your Projects
Edit `app/components/Projects.tsx` - update the `projects` array with your real projects.

### 3. Customize Tech Stack
Edit `app/components/TechStack.tsx` - modify the `technologies` array:
```typescript
{ name: 'React Native', level: 95, color: '#61DAFB', category: 'Mobile' }
```

### 4. Update Services
Edit `app/components/Services.tsx` - customize the `services` array to match your offerings.

## 🎨 Color Customization

All colors are in `app/globals.css`:

```css
:root {
  --primary: #3b82f6;      /* Main blue */
  --secondary: #0ea5e9;    /* Cyan accent */
  --accent: #60a5fa;       /* Light blue */
}
```

Change these to any color you like!

## 📱 Testing Responsive Design

1. **Desktop**: Default view at http://localhost:3000
2. **Mobile**: 
   - Open Chrome DevTools (F12)
   - Click device toolbar icon
   - Select mobile device

## 🚢 Ready to Deploy?

### Deploy to Vercel (5 minutes)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live at `yourproject.vercel.app`

## 🆘 Common Issues

**Port 3000 already in use?**
```bash
# Kill the process
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

**Styles not loading?**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

**Module not found errors?**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 💡 Pro Tips

1. **Smooth Scrolling**: All navigation links use anchor tags (#home, #services, etc.)
2. **Animations**: Powered by Framer Motion - check docs at [framer.com/motion](https://www.framer.com/motion)
3. **Icons**: Using Lucide React - browse icons at [lucide.dev](https://lucide.dev)
4. **SEO Ready**: Meta tags are in `app/layout.tsx`

## 📞 Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Review component files for inline comments
- Each component is self-contained and easy to understand

---

**Happy Coding! 💙**



