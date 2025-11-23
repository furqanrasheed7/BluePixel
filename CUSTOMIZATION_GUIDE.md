# 🎨 BluePixel Customization Guide

Step-by-step guide to make this portfolio truly yours!

## 🚀 Quick 5-Minute Customization

### Step 1: Update Contact Information (2 min)

📝 **File**: `app/components/Contact.tsx`

Find this section (around line 29):
```typescript
const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'hello@bluepixel.dev',  // ← Change this
    link: 'mailto:hello@bluepixel.dev',  // ← Change this
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+1 (555) 123-4567',  // ← Change this
    link: 'tel:+15551234567',  // ← Change this
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Remote Worldwide',  // ← Change this
    link: '#',
  },
];
```

### Step 2: Update Social Links (1 min)

📝 **File**: `app/components/Contact.tsx`

Find this section (around line 43):
```typescript
const socialLinks = [
  { icon: Github, link: '#', color: 'hover:text-gray-400' },  // ← Add your GitHub
  { icon: Linkedin, link: '#', color: 'hover:text-blue-600' },  // ← Add your LinkedIn
  { icon: Twitter, link: '#', color: 'hover:text-sky-400' },  // ← Add your Twitter
];
```

Replace `'#'` with your actual URLs:
```typescript
const socialLinks = [
  { icon: Github, link: 'https://github.com/yourusername', color: 'hover:text-gray-400' },
  { icon: Linkedin, link: 'https://linkedin.com/in/yourprofile', color: 'hover:text-blue-600' },
  { icon: Twitter, link: 'https://twitter.com/yourhandle', color: 'hover:text-sky-400' },
];
```

### Step 3: Update Company Name (1 min)

📝 **File**: `app/components/Navigation.tsx` (line 26)

```typescript
<motion.div className="text-2xl font-bold gradient-text">
  BluePixel  // ← Change this if you want
</motion.div>
```

📝 **File**: `app/components/Footer.tsx` (line 11)

```typescript
<p className="text-2xl font-bold gradient-text mb-2">BluePixel</p>
```

### Step 4: Update Stats (1 min)

📝 **File**: `app/components/TechStack.tsx` (around line 130)

```typescript
<div className="glass rounded-2xl p-6 min-w-[280px]">
  <h3 className="text-3xl font-bold gradient-text mb-2">50+</h3>  // ← Change
  <p className="text-gray-400">Projects Completed</p>
</div>
<div className="glass rounded-2xl p-6">
  <h3 className="text-3xl font-bold gradient-text mb-2">30+</h3>  // ← Change
  <p className="text-gray-400">Happy Clients</p>
</div>
<div className="glass rounded-2xl p-6">
  <h3 className="text-3xl font-bold gradient-text mb-2">5+</h3>  // ← Change
  <p className="text-gray-400">Years Experience</p>
</div>
```

**Done! Your basic info is updated.** 🎉

---

## 📊 Intermediate Customization (15-30 min)

### Update Your Tech Stack

📝 **File**: `app/components/TechStack.tsx` (around line 7)

Each technology has:
- `name`: Display name
- `level`: Expertise percentage (0-100)
- `color`: Hex color for the node
- `category`: Type of technology

```typescript
const technologies = [
  { name: 'React Native', level: 95, color: '#61DAFB', category: 'Mobile' },
  // Add your technologies here
  { name: 'Your Tech', level: 85, color: '#FF6B6B', category: 'Category' },
];
```

**Popular Tech Colors:**
```typescript
// Frontend
React: '#61DAFB'
Vue: '#42B883'
Angular: '#DD0031'
Svelte: '#FF3E00'

// Backend
Node.js: '#339933'
Python: '#3776AB'
Java: '#007396'
Go: '#00ADD8'

// Mobile
React Native: '#61DAFB'
Flutter: '#02569B'
Swift: '#FA7343'
Kotlin: '#7F52FF'

// Databases
MongoDB: '#47A248'
PostgreSQL: '#336791'
MySQL: '#4479A1'
Redis: '#DC382D'

// Cloud
AWS: '#FF9900'
Azure: '#0089D6'
Google Cloud: '#4285F4'
Docker: '#2496ED'
```

### Update Projects

📝 **File**: `app/components/Projects.tsx` (around line 8)

Replace example projects with your real ones:

```typescript
const projects = [
  {
    title: 'Your App Name',  // ← Your project title
    description: 'What does it do? Who is it for?',  // ← Brief description
    tags: ['React Native', 'Firebase', 'TypeScript'],  // ← Tech used
    color: 'from-blue-500 to-indigo-600',  // ← Gradient colors
    gradient: 'bg-gradient-to-br from-blue-500/20 to-indigo-600/20',  // ← Background
  },
  // Add more projects...
];
```

**Gradient Color Combinations:**
```typescript
// Blue themes
'from-blue-500 to-indigo-600'
'from-cyan-500 to-blue-600'
'from-sky-400 to-blue-500'

// Warm themes
'from-orange-500 to-red-600'
'from-yellow-500 to-orange-600'
'from-red-500 to-pink-600'

// Cool themes
'from-green-500 to-emerald-600'
'from-teal-500 to-cyan-600'
'from-purple-500 to-pink-600'
```

### Update Services

📝 **File**: `app/components/Services.tsx` (around line 8)

Customize what you offer:

```typescript
const services = [
  {
    icon: Smartphone,  // ← Choose an icon from lucide-react
    title: 'Your Service',  // ← Service name
    description: 'What you provide and how it helps clients',  // ← Description
    color: 'from-blue-500 to-cyan-500',  // ← Icon gradient
  },
  // Add more services...
];
```

**Available Icons** (import from lucide-react):
- `Smartphone`, `Globe`, `Code`, `Palette`, `Zap`, `Shield`
- `Database`, `Cloud`, `Cpu`, `Settings`, `Tool`, `Package`
- `Users`, `MessageCircle`, `Star`, `Award`, `Target`, `TrendingUp`
- [See all icons at lucide.dev](https://lucide.dev)

### Customize Hero Text

📝 **File**: `app/components/Hero.tsx`

**Main Headline** (around line 61):
```typescript
<motion.h1>
  <span className="gradient-text">Building Digital</span>  // ← Change this
  <br />
  <span className="text-white">Experiences</span>  // ← Change this
</motion.h1>
```

**Subtitle** (around line 73):
```typescript
<motion.p>
  We craft stunning mobile and web applications...  // ← Change this
</motion.p>
```

**Buttons** (around line 84):
```typescript
<a href="#contact">
  <span>Start Your Project</span>  // ← Change CTA text
</a>
<a href="#projects">
  View Our Work  // ← Change button text
</a>
```

---

## 🎨 Advanced Customization (30-60 min)

### Change Color Scheme

📝 **File**: `app/globals.css`

**Current Blue Theme:**
```css
:root {
  --background: #030712;    /* Dark blue-black */
  --foreground: #f0f9ff;    /* Light blue-white */
  --primary: #3b82f6;       /* Blue */
  --primary-dark: #1e40af;  /* Dark blue */
  --secondary: #0ea5e9;     /* Cyan */
  --accent: #60a5fa;        /* Light blue */
  --card-bg: #0f172a;       /* Dark card background */
  --card-border: #1e293b;   /* Card border */
}
```

**Example: Purple Theme**
```css
:root {
  --background: #0a0214;    /* Dark purple-black */
  --foreground: #f5f0ff;    /* Light purple-white */
  --primary: #8b5cf6;       /* Purple */
  --primary-dark: #6d28d9;  /* Dark purple */
  --secondary: #a78bfa;     /* Light purple */
  --accent: #c4b5fd;        /* Very light purple */
  --card-bg: #1e1433;       /* Dark card background */
  --card-border: #2d1f4d;   /* Card border */
}
```

**Example: Green Theme**
```css
:root {
  --background: #021208;    /* Dark green-black */
  --foreground: #f0fdf4;    /* Light green-white */
  --primary: #10b981;       /* Green */
  --primary-dark: #047857;  /* Dark green */
  --secondary: #34d399;     /* Light green */
  --accent: #6ee7b7;        /* Very light green */
  --card-bg: #0f2318;       /* Dark card background */
  --card-border: #1e3a28;   /* Card border */
}
```

### Add Your Logo

1. **Add logo file** to `public/` folder (e.g., `logo.png`)

2. **Update Navigation** (`app/components/Navigation.tsx`):
```typescript
import Image from 'next/image';

// Replace the text with:
<motion.div className="flex items-center space-x-2">
  <Image src="/logo.png" alt="BluePixel" width={40} height={40} />
  <span className="text-2xl font-bold gradient-text">BluePixel</span>
</motion.div>
```

### Add Favicon

1. Replace `app/favicon.ico` with your icon
2. Or create multiple sizes:
   - `public/favicon-16x16.png`
   - `public/favicon-32x32.png`
   - `public/apple-touch-icon.png`

3. Update `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your Description",
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};
```

### Modify Animations

📝 **File**: Any component file

**Change animation speed:**
```typescript
// Slower
transition={{ duration: 1.2 }}  // Default is 0.6

// Faster
transition={{ duration: 0.3 }}
```

**Change animation type:**
```typescript
// Bounce
transition={{ type: "spring", bounce: 0.5 }}

// Smooth
transition={{ ease: "easeInOut" }}

// Sharp
transition={{ ease: "easeIn" }}
```

**Disable animations on mobile:**
```typescript
const shouldAnimate = window.innerWidth > 768;

<motion.div
  animate={shouldAnimate ? { opacity: 1 } : {}}
>
```

### Add New Section

1. **Create component** `app/components/YourSection.tsx`:
```typescript
'use client';

export default function YourSection() {
  return (
    <section id="yoursection" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold gradient-text mb-8">
          Your Section Title
        </h2>
        {/* Your content here */}
      </div>
    </section>
  );
}
```

2. **Import in page** (`app/page.tsx`):
```typescript
import YourSection from './components/YourSection';

export default function Home() {
  return (
    <main>
      {/* ...other sections */}
      <YourSection />
      {/* ...other sections */}
    </main>
  );
}
```

3. **Add to navigation** (`app/components/Navigation.tsx`):
```typescript
const navItems = [
  // ...other items
  { name: 'Your Section', href: '#yoursection' },
];
```

---

## 🎯 Common Customizations Checklist

Use this checklist to ensure you've personalized everything:

### Content
- [ ] Company name
- [ ] Contact email
- [ ] Phone number
- [ ] Location
- [ ] Social media links
- [ ] Hero headline
- [ ] Hero subtitle
- [ ] Services (6 items)
- [ ] Projects (6 items)
- [ ] Tech stack (12 items)
- [ ] Statistics (4 numbers)

### Branding
- [ ] Logo (if applicable)
- [ ] Favicon
- [ ] Color scheme
- [ ] Font choices (optional)

### SEO
- [ ] Page title (`layout.tsx`)
- [ ] Meta description (`layout.tsx`)
- [ ] Keywords (optional)

### Functionality
- [ ] Contact form submission (connect to backend/email service)
- [ ] Analytics (Google Analytics)
- [ ] Project links (GitHub, live demos)

---

## 💡 Pro Tips

1. **Make Changes Incrementally**: Edit one section, save, check browser
2. **Use Browser DevTools**: Inspect elements to understand styling
3. **Keep Backups**: Commit to Git after each major change
4. **Test Mobile**: Always check mobile view (DevTools → Device Toolbar)
5. **Ask for Feedback**: Show to friends/colleagues before launching

## 🚨 Common Mistakes to Avoid

❌ Editing `node_modules` (changes will be lost)  
❌ Forgetting to update BOTH Navigation and Footer  
❌ Using very long text (breaks mobile layout)  
❌ Forgetting to test on mobile  
❌ Not committing changes to Git  
❌ Changing TypeScript types without understanding  

## 📞 Need More Help?

1. Check component code (well-commented)
2. Review other documentation files
3. Search Next.js/React/Tailwind docs
4. Each component is self-contained and modular

---

**Happy customizing! Make it uniquely yours! 💙**



