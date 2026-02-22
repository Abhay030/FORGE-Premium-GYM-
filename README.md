# FORGE Premium Gym

![FORGE Premium Gym](/gym-next/public/assets/trainer-1.png)

**🔴 Live Demo: [https://forge-premium-gym.vercel.app/](https://forge-premium-gym.vercel.app/)**

A sleek, high-performance web application for a modern premium fitness club. This project was originally designed as a static HTML/CSS/JS site and has been fully converted into a dynamic **Next.js 15 (App Router)** application.

## 🚀 Features

- **Blazing Fast Performance**: Built on Next.js 15 utilizing the App Router and Turbopack for near-instant load times.
- **Scroll-Driven Canvas Animation**: A custom interactive scroll animation in the hero section creates a cinematic 3D reveal effect as users scroll down the page.
- **Dynamic Scroll Animations**: Elements fade in, scale, and shift beautifully using custom Intersection Observer hooks (`ScrollReveal`).
- **Interactive Counters**: Animated statistics in the About section that count up when they enter the viewport.
- **Rich CSS Aesthetics**: Completely custom responsive design relying heavily on CSS variables, glassmorphism, dynamic gradients, and modern hover states.
- **Optimized Fonts**: Uses `next/font/google` for optimal loading of 'Oswald' (headings) and 'Inter' (body text).
- **Responsive Layouts**: Fully responsive experience optimized for mobile, tablet, and desktop viewing.

## 🛠️ Technology Stack

- **Framework**: Next.js 15
- **Styling**: Vanilla CSS (Global Variables, CSS Modules architecture)
- **Animations**: CSS Keyframes + Canvas API + Intersection Observer API
- **Fonts**: Google Fonts (`next/font`)

## 📂 Project Structure

```text
gym-next/
├── public/
│   └── assets/             # Static images, canvas animation frames
├── src/
│   ├── app/
│   │   ├── layout.js       # Root layout, font configuration, metadata
│   │   ├── page.js         # Single-page assembly of all sections
│   │   └── globals.css     # Global styles, variables, and cross-component animations
│   ├── components/         # Reusable UI sections
│   │   ├── About.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx        # Canvas animation component
│   │   ├── Marquee.jsx     # Scrolling text ticker
│   │   ├── Navbar.jsx
│   │   ├── Pricing.jsx
│   │   ├── Programs.jsx
│   │   ├── ScrollReveal.jsx # Scroll detection wrapper
│   │   ├── Testimonials.jsx # Auto-rotating carousel
│   │   └── Trainers.jsx
│   └── hooks/              # Custom React Hooks
│       ├── useCounter.js          # Number counting animation logic
│       └── useScrollAnimation.js  # Canvas scroll sync logic
```

## 💻 Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Abhay030/FORGE-Premium-GYM-.git
   cd FORGE-Premium-GYM-
   cd gym-next
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the site:**
   Open `http://localhost:3000` in your browser.

## 🎨 Design Highlights

- **Hero Section**: Features a striking left-aligned title setup, pushing the boundaries of typical centering to allow the subject model to act as a central visual anchor. Includes vertical typography on the right flank and an animated text marquee.
- **Visual Feedback**: Hover states on elements like Pricing Cards and Trainer Portraits feature complex CSS filters. For example, trainers start in grayscale and blossom into full color on hover, accompanied by a slight zoom rotation.
- **Immersive Scroll**: Uses scroll indicators, a vertical progress bar, and frame counters tied directly to the user's scroll depth.
