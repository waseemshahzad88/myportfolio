# FunApp 🚀

A modern Next.js application built with **Tailwind CSS 4** and **TypeScript**. Experience the future of web development with cutting-edge technologies.

## ✨ Features

- **Next.js 15** - Latest version with App Router and Turbopack
- **React 19** - Latest React with new features and improvements
- **Tailwind CSS 4** - Next-generation CSS framework with modern syntax
- **TypeScript** - Full type safety and better development experience
- **Modern Design System** - Beautiful UI components with CSS variables
- **Responsive Design** - Mobile-first approach with modern breakpoints
- **Performance Optimized** - Built-in optimizations and best practices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd funapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## 🎨 Tailwind CSS 4 Features

This project showcases the latest Tailwind CSS 4 features:

### New Import Syntax
```css
@import "tailwindcss";
```

### CSS Variables Integration
```css
@theme inline {
  --color-primary: var(--primary);
  --color-background: var(--background);
}
```

### Modern Color System
- Semantic color variables
- Dark mode support
- CSS custom properties integration

### Enhanced Typography
- Responsive text sizing
- Modern font stacks
- Improved readability

## 🏗️ Project Structure

```
funapp/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles with Tailwind CSS 4
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable UI components
│   │   └── ui/             # Base UI components
│   │       ├── Button.tsx   # Button component
│   │       ├── Card.tsx     # Card component
│   │       └── index.ts     # Component exports
│   └── lib/                 # Utility functions
│       └── utils.ts         # Common utilities
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.mjs       # PostCSS configuration
└── package.json             # Dependencies and scripts
```

## 🎯 Key Components

### Button Component
A versatile button component with multiple variants and sizes:
- `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
- `sm`, `default`, `lg`, `icon` sizes
- Full TypeScript support
- Accessible by default

### Card Component
A flexible card component for content organization:
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`
- Consistent spacing and typography
- Responsive design
- Modern shadow and border system

## 🌙 Dark Mode Support

The application includes built-in dark mode support using CSS variables and `prefers-color-scheme`. Colors automatically adapt based on user preference.

## 📱 Responsive Design

Built with a mobile-first approach using Tailwind CSS responsive utilities:
- Mobile-optimized layouts
- Tablet and desktop breakpoints
- Flexible grid systems
- Touch-friendly interactions

## 🔧 Customization

### Colors
Modify the color scheme in `src/app/globals.css`:
```css
:root {
  --primary: #3b82f6;
  --background: #ffffff;
  --foreground: #171717;
}
```

### Typography
Customize fonts in `tailwind.config.ts`:
```typescript
fontFamily: {
  sans: ['var(--font-geist-sans)', 'Arial', 'Helvetica', 'sans-serif'],
  mono: ['var(--font-geist-mono)', 'monospace'],
}
```

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS 4 Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS team for the revolutionary CSS framework
- React team for the powerful UI library
- TypeScript team for the type safety

---

Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS 4
