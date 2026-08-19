# ⚡ CyberMatrix Portfolio OS

> A responsive, high-performance personal developer portfolio built with **Next.js (App Router, JavaScript)** and **Tailwind CSS**, inspired by the industrial **Nothing OS / Cyber-Minimalist** aesthetic with a signature **Electric Chartreuse & Cyber Cyan Matrix** theme.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Status](https://img.shields.io/badge/Status-Production_Ready-DFFF00?style=for-the-badge)

---

## 🎨 Visual & Theme Design System

- **AMOLED Deep Black Background**: Pure AMOLED depth (`#070709` / `#030305`) paired with translucent slate glassmorphism cards (`#111116/85`) and subtle dot-matrix background grids.
- **Dual Neon Matrix Accents**:
  - **Electric Chartreuse (`#DFFF00`)**: Section headers, status badges, active indicators, and glowing highlights.
  - **Cyber Cyan (`#00F0FF`)**: Interactive pills, hover state glows, link accents, and secondary badges.
- **Space-Themed Animated Cursor**:
  - Rotating planetary satellite reticle with trailing cosmic stardust particles.
  - Interactive gravitational expansion on hover and burst ripples on click.
  - Automatic detection and support for custom cursor sprites placed in `public/cursor-icon.png`.
- **Interactive 3D Particle Constellation**:
  - 60 FPS HTML5 Canvas particle system reacting smoothly to mouse movements and device parallax.

---

## 🚀 Architecture & Route Overview

| Route | Type | Description |
| :--- | :--- | :--- |
| **`/`** | Client/Server | **Home Hero**: Verified photo frame with 1.25x hover zoom, prominent name, terminal metrics, quick CTAs, and featured project teaser. |
| **`/about`** | SSR | **01. About**: Background story, **Christ University** academic foundation, and 3 core engineering principles. |
| **`/skills`** | SSR | **02. Skills**: Categorized radar (Languages, Full Stack, Databases, Tools, AI/ML) with glowing cyber progress meters. |
| **`/projects`** | SSR + CSR | **03. Projects Showcase**: Server-rendered repository showcase with dynamic client-side filtering (`All`, `Full Stack`, `Web`, `Python/AI`) and counter badges. |
| **`/projects/[id]`** | Dynamic SSR | **Project Details**: Parameterized route resolving `params.id` with full architectural layers, metrics, and feature checklists. |
| **`/achievements`** | SSR | **04. Achievements**: Verifiable hackathon wins, Dean's Merit List, certifications, and open-source milestones. |
| **`/contact`** | Client Form | **05. Contact**: Controlled form with real-time regex/length validation, SSL-encrypted status, success modal, and copyable email. |

---

## 📂 Project Structure

```
my-portfolio/
├── app/
│   ├── layout.js              # Global root layout (SEO metadata, 3D Canvas, Space Cursor, Navbar, Footer)
│   ├── globals.css            # Tailwind directives, Nothing OS dot-matrix styles, custom scrollbars
│   ├── page.js                # Home (Hero section, ProfilePhotoFrame, bio, specs, CTAs)
│   ├── about/
│   │   └── page.js            # 01. About (Background story, Christ University education, 3 tenets)
│   ├── skills/
│   │   └── page.js            # 02. Skills (Languages, Full Stack, Databases, Tools, AI/ML)
│   ├── projects/
│   │   ├── page.js            # 03. Projects Showcase (SSR Server Component with ProjectFilter)
│   │   └── [id]/
│   │       └── page.js        # Dynamic Project Details Route (Architectural breakdown & metrics)
│   ├── achievements/
│   │   └── page.js            # 04. Achievements & Badges (Hackathons, honors, certifications)
│   └── contact/
│       └── page.js            # 05. Let's Connect (Interactive contact form with real-time validation)
├── components/
│   ├── CyberMatrixBackground.js # Interactive 3D particle constellation & dot-matrix canvas
│   ├── SpaceCyberCursor.js      # Space-themed orbital reticle cursor with stardust particle trail
│   ├── ProfilePhotoFrame.js     # Cyber photo frame with smooth 1.25x hover zoom (unfiltered clarity)
│   ├── Navbar.js                # Sticky glassmorphic navbar with active route pills & social links
│   ├── Footer.js                # Minimalist footer with system telemetry, index links, and socials
│   ├── ProjectCard.js           # Reusable card with stack badges, metrics preview, and direct repo links
│   └── ProjectFilter.js         # Client Component with useState() filter pills and instant counts
├── lib/
│   └── projectsData.js          # Centralized repository database & async SSR fetch helpers
├── public/
│   ├── profile.jpg              # User's uploaded portrait photo (clean & natural)
│   ├── avatar.svg               # Fallback cyber space developer illustration
│   └── cursor-icon.png          # Optional custom cursor sprite
├── package.json
└── tailwind.config.js
```

---

## 🛠️ Getting Started Locally

### Prerequisites
- **Node.js**: `v18.0.0` or later
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Bashenger/my-portfolio.git
   cd my-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Create a production build**:
   ```bash
   npm run build
   npm run start
   ```

---

## ⚙️ Customization Guide

### 1. Profile Picture
- Place your photo inside the `public/` directory named `profile.jpg` (or `profile.png`).
- [`components/ProfilePhotoFrame.js`](file:///c:/Users/akpvj/Desktop/Christ/Trimester-1/FSD/Next.js/my-portfolio-og/components/ProfilePhotoFrame.js) will automatically render it with smooth 1.25x hover zoom and ambient glowing orbit rings.

### 2. Custom Cursor Sprite
- Place your custom icon or image inside the `public/` directory named `cursor-icon.png` (recommended 24x24 px to 48x48 px PNG/SVG).
- [`components/SpaceCyberCursor.js`](file:///c:/Users/akpvj/Desktop/Christ/Trimester-1/FSD/Next.js/my-portfolio-og/components/SpaceCyberCursor.js) will automatically load it inside the rotating space orbital reticle.

### 3. Updating Projects
- Open [`lib/projectsData.js`](file:///c:/Users/akpvj/Desktop/Christ/Trimester-1/FSD/Next.js/my-portfolio-og/lib/projectsData.js) to add, edit, or remove project specifications, live demo URLs, GitHub repositories, and tech stacks.

---

## 👤 Author & Connect

**Aditya Krishna Prasad Venna**  
*Full Stack & Systems Engineer*

- **Email**: [akpv.junnu@gmail.com](mailto:akpv.junnu@gmail.com)
- **LinkedIn**: [linkedin.com/in/akpvenna](https://www.linkedin.com/in/akpvenna/)
- **GitHub**: [@Bashenger](https://github.com/Bashenger)
- **Location**: Bengaluru, India

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
