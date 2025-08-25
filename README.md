# Bunyaat - Modern Crochet E-commerce

A modern, responsive e-commerce website for handcrafted crochet products built with Next.js 15, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS
- **State Management**: Zustand for cart and global state
- **Animations**: Framer Motion for smooth interactions
- **UI Components**: Headless UI for accessible components
- **Image Optimization**: Next.js Image component with custom optimization
- **Search**: Advanced search with modal interface
- **Responsive Design**: Mobile-first approach
- **Cart Functionality**: Persistent cart with localStorage
- **Product Management**: Type-safe product data structure

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bunyaat-modern
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 15 App Router
│   ├── checkout/          # Checkout page
│   ├── product/[id]/      # Dynamic product pages
│   ├── shop/              # Shop listing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── cart/              # Cart components
│   ├── layout/            # Layout components
│   ├── product/           # Product components
│   ├── search/            # Search components
│   └── ui/                # UI components
├── data/                  # Static data
├── services/              # API services
├── store/                 # Zustand stores
└── types/                 # TypeScript types
```

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **UI Components**: Headless UI
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image

## 🎨 Design System

The project uses a custom design system with:
- **Colors**: Ivory, bone, soft taupe, warm beige, deep forest green
- **Typography**: Playfair Display (serif), Inter (sans), Montserrat (subheadings)
- **Components**: Consistent button styles, form elements, and layouts

## 📱 Pages

- **Home**: Hero section, featured products, about section
- **Shop**: Product listing with filters, search, and pagination
- **Product Detail**: Individual product pages with image gallery
- **Checkout**: Multi-step checkout process
- **Cart**: Slide-out cart with item management

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

## 🧪 Testing

The project is set up for testing with:
- Component testing structure
- Type safety with TypeScript
- ESLint for code quality

## 📈 Performance

- **Image Optimization**: Automatic WebP conversion and lazy loading
- **Code Splitting**: Automatic with Next.js
- **Bundle Analysis**: Built-in with Next.js
- **Caching**: Optimized caching strategies

## 🔒 Security

- **Headers**: Security headers configured in `vercel.json`
- **Type Safety**: Full TypeScript coverage
- **Input Validation**: Form validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- All the open-source contributors
