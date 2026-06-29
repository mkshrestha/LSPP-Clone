# LSPP Clone — Leapfrog Student Partnership Program

A pixel-close frontend clone of the **Leapfrog Student Partnership Program (LSPP)** website, built using **React**, **TypeScript**, and **Tailwind CSS**.

This project recreates the original design and user experience of the official LSPP website while following modern frontend development practices and component-based architecture.

## Demo

Original Website: https://studentpartner.lftechnology.com/

---

## Features

* Responsive and mobile-friendly design
* Component-based architecture
* Smooth scrolling navigation
* Interactive UI sections
* Reusable UI components
* Type-safe development with TypeScript
* Utility-first styling using Tailwind CSS
* Optimized development workflow with Vite

---

## Tech Stack

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| React           | Frontend Library                |
| TypeScript      | Static Typing                   |
| Vite            | Build Tool & Development Server |
| Tailwind CSS v3 | Styling Framework               |
| Google Fonts    | Typography (Poppins & Inter)    |

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

* Node.js (v18 or higher recommended)
* npm or yarn

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd lspp
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## Available Scripts

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```text
lspp/
├── public/
│   └── images/
│       ├── hero/              # Hero section assets
│       ├── highlights/        # Gallery and highlight images
│       ├── mentors/           # Mentor and partner images
│       ├── resources/         # Resource section assets
│       ├── students/          # Student-related images
│       └── testimonials/      # Testimonial profile images
│
├── src/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Careers.tsx
│   │   │   ├── Contributions.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Highlights.tsx
│   │   │   ├── Newsletter.tsx
│   │   │   ├── PartnersMentors.tsx
│   │   │   ├── Perks.tsx
│   │   │   ├── Resources.tsx
│   │   │   ├── Stats.tsx
│   │   │   └── Testimonials.tsx
│   │   │
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       └── SectionHeader.tsx
│   │
│   ├── constants/
│   │   ├── navLinks.ts
│   │   ├── perks.ts
│   │   ├── siteConfig.ts
│   │   └── testimonials.ts
│   │
│   ├── hooks/
│   │   ├── useCountUp.ts
│   │   ├── useInView.ts
│   │   ├── useLightbox.ts
│   │   ├── useScrollSpy.ts
│   │   └── ...
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Customization

### Updating Colors and Typography

Modify the Tailwind configuration file:

```text
tailwind.config.js
```

Update font imports in:

```text
index.html
```

---

### Updating Website Content

Most textual content is stored inside:

```text
src/constants/
```

Update navigation items, perks, testimonials, and other static content without modifying the components.

---

### Replacing Images

All publicly accessible images are stored inside:

```text
public/images/
```

Replace or add assets in the appropriate subdirectories and update their paths inside the corresponding components.

---

### Updating External Links

Update external URLs and site-wide configurations in:

```text
src/constants/siteConfig.ts
```

---

## License

This project is intended for educational and learning purposes only.

All original branding, assets, and content belong to their respective owners.

---

## Acknowledgements

* Leapfrog Technology
* Leapfrog Student Partnership Program
* React
* Tailwind CSS
* Vite
