# 🔵 BluePixel - Portfolio Website

A modern, minimalistic portfolio website for BluePixel, a mobile and web app development team specializing in React Native and cutting-edge web technologies.

![BluePixel](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- 🎨 **Beautiful Blue-Themed Dark Design** - Sleek, modern UI with a professional blue color palette
- 🚀 **Smooth Animations** - Powered by Framer Motion for fluid, eye-catching interactions
- 📱 **Fully Responsive** - Perfect experience on all devices from mobile to desktop
- 🌟 **Unique Tech Stack Visualization** - Interactive circular orbit system showcasing technologies
- 💼 **Services Showcase** - Comprehensive display of capabilities and offerings
- 🎯 **Projects Portfolio** - Elegant presentation of completed work
- 📬 **Contact Form** - Easy-to-use contact form for client inquiries
- ⚡ **Performance Optimized** - Built with Next.js 15 for lightning-fast loading

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Geist Sans & Geist Mono

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the bluepixel directory)
   ```bash
   cd bluepixel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the website in action!

## 📁 Project Structure

```
bluepixel/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx    # Sticky navigation bar
│   │   ├── Hero.tsx          # Hero section with animations
│   │   ├── Services.tsx      # Services showcase
│   │   ├── Projects.tsx      # Portfolio projects
│   │   ├── TechStack.tsx     # Unique tech visualization
│   │   ├── Contact.tsx       # Contact form
│   │   └── Footer.tsx        # Footer component
│   ├── globals.css           # Global styles and theme
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page
├── public/                   # Static assets
├── package.json              # Dependencies
└── README.md                 # You are here!
```

## 🎨 Customization

### Colors

The color scheme is defined in `app/globals.css`. You can customize the blue theme by modifying these CSS variables:

```css
:root {
  --background: #030712;
  --foreground: #f0f9ff;
  --primary: #3b82f6;
  --primary-dark: #1e40af;
  --secondary: #0ea5e9;
  --accent: #60a5fa;
}
```

### Content

- **Services:** Edit the `services` array in `app/components/Services.tsx`
- **Projects:** Update the `projects` array in `app/components/Projects.tsx`
- **Tech Stack:** Modify the `technologies` array in `app/components/TechStack.tsx`
- **Contact Info:** Update contact details in `app/components/Contact.tsx`

## 🚢 Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your Next.js app is with [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and deploy it

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Features Explained

### Tech Stack Visualization

The **Tech Stack Universe** is a unique feature that sets this portfolio apart:
- Interactive circular orbit system displaying technologies
- Hover to reveal expertise levels
- Animated rotation effects
- Real-time tooltips with skill percentages

### Glass Morphism Design

Modern glassmorphism effects throughout:
- Semi-transparent cards with backdrop blur
- Subtle borders and shadows
- Smooth transitions and hover effects

### Responsive Navigation

- Smooth scrolling to sections
- Glass effect on scroll
- Mobile-friendly hamburger menu
- Animated menu transitions

## 🤝 Contributing

This is a portfolio project, but if you'd like to suggest improvements:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💙 About BluePixel

BluePixel is a team of passionate developers specializing in:
- 📱 React Native mobile app development
- 🌐 Modern web application development
- 🎨 UI/UX design and implementation
- ⚡ Performance optimization
- 🔒 Secure, scalable solutions

---

**Made with 💙 by BluePixel Team**

For inquiries: hello@bluepixel.dev
