# TESTEST

A modern Next.js application built with TypeScript, featuring a clean architecture and production-ready configuration.

## Features

- ⚡ **Next.js 14** with App Router
- 🎯 **TypeScript** for type safety
- 🎨 **CSS Modules** for component styling
- 📏 **ESLint** and **Prettier** for code quality
- 🚀 **Production-ready** configuration
- 📱 **Responsive** design
- 🎭 **Component library** foundation

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting

## Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   └── ui/              # Reusable UI components
│   ├── lib/                 # Utility functions
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## Development Guidelines

### Code Style

This project uses ESLint and Prettier for consistent code formatting. Run `npm run format` before committing changes.

### TypeScript

All components should be written in TypeScript with proper type definitions. Use the `src/types` directory for shared type definitions.

### Components

- Place reusable UI components in `src/components/ui/`
- Use CSS Modules for component styling
- Follow the established naming conventions

## Deployment

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com/):

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Deploy with zero configuration

You can also deploy to other platforms like [Netlify](https://www.netlify.com/), [AWS](https://aws.amazon.com/), or any platform that supports Node.js.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Run tests and linting: `npm run lint && npm run type-check`
5. Commit your changes: `git commit -m 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a pull request

## License

This project is licensed under the MIT License.