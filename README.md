# Modern Minimalist Developer Portfolio

A high-performance, aesthetically refined developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed with a professional minimalist philosophy — focusing on clean typography, intentional whitespace, and subtle interactions.

![Portfolio Preview](https://picsum.photos/seed/portfolio-preview/1200/630)

## ✨ key Features

- **CV-Centric Layout**: A structured, single-page professional profile designed for readability and impact.
- **Professional Minimalist Aesthetic**: A calm, neutral palette with a focus on negative space and elegant typography.
- **Adaptive Dark Mode**: A premium, zinc-based dark theme that automatically syncs with system preferences.
- **Fluid Motion**: Staggered entry animations and scroll-triggered reveals powered by **Framer Motion**.
- **Responsive Architecture**: Mobile-first design that maintains visual integrity across all device sizes.
- **Content-First Design**: Easy-to-manage data layers for work experience, project showcases, and skill sets.

## 🛠️ Technical Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)

## 📁 Project Structure

```text
/app
  ├── layout.tsx      # Root layout & font configuration
  ├── page.tsx        # Portfolio entry point
  └── globals.css     # Design tokens & Tailwind 4 configuration
/components
  ├── custom          # Core portfolio modules (Hero, Experience, Projects, etc.)
  └── ui              # Base shadcn/ui primitives
/data
  ├── profile.ts      # Personal metadata & bio
  ├── experience.ts   # Career timeline data
  ├── projects.ts     # Portfolio work showcases
  └── skills.ts       # Categorized skill sets
```

## 🚀 Getting Started

1. **Clone & Install**:
   ```bash
   git clone <repository-url>
   cd dev-cv-portfolio
   npm install
   ```

2. **Run Locally**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🎨 Customization

All personal content is centralized in the `/data` directory. To personalize this portfolio, simply update the TypeScript files in that folder with your own information.

---

*Designed and engineered with passion for elegant web experiences.*
