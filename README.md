# Revenue Dashboard - React Application

A pixel-perfect financial dashboard built with React, TypeScript, Vite, and Tailwind CSS. Features real-time data fetching from a REST API, comprehensive unit tests, and a responsive design.

## Project Overview

This is a plain React application that displays:
- Available balance with withdraw functionality
- Revenue trends visualization with Recharts
- Financial metrics panel (Ledger Balance, Total Payout, Total Revenue, Pending Payout)
- Transaction list with filter and export capabilities
- Responsive navigation and sidebar

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities

## Installation

### Prerequisites
- Node.js 16+ and npm/yarn

### Setup Steps

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Start development server:**
   \`\`\`bash
   npm run dev
   \`\`\`
   The app will be available at `http://localhost:3000`

3. **Build for production:**
   \`\`\`bash
   npm run build
   \`\`\`

4. **Preview production build:**
   \`\`\`bash
   npm run preview
   \`\`\`

## Testing

### Run all tests
\`\`\`bash
npm run test
\`\`\`

### Run tests with UI
\`\`\`bash
npm run test:ui
\`\`\`

### Generate coverage report
\`\`\`bash
npm run test:coverage
\`\`\`

## Project Structure

\`\`\`
src/
├── components/
│   ├── Navbar.tsx              # Top navigation bar
│   ├── Sidebar.tsx             # Left sidebar navigation
│   ├── BalanceCard.tsx         # Available balance display
│   ├── RevenueChart.tsx        # Revenue trend chart
│   ├── MetricsPanel.tsx        # Financial metrics display
│   ├── TransactionList.tsx     # Transaction table
│   └── __tests__/              # Component tests
├── pages/
│   └── RevenuePage.tsx         # Main revenue page
├── hooks/
│   ├── useApi.ts               # API data fetching hook
│   └── __tests__/              # Hook tests
├── App.tsx                     # Root component
├── main.tsx                    # Entry point
└── index.css                   # Global styles
\`\`\`

## API Integration

The application fetches data from: `https://fe-task-api.mainstack.io`

### Endpoints Used:
- `GET /user` - Retrieve user data
- `GET /wallet` - Retrieve wallet data
- `GET /transactions` - Retrieve transaction history

## Key Features

### Components

1. **Navbar** - Navigation with active Revenue tab indicator
2. **Sidebar** - Icon-based navigation for different sections
3. **BalanceCard** - Displays available balance with withdraw button
4. **RevenueChart** - Line chart showing revenue trends over time
5. **MetricsPanel** - Displays key financial metrics with info icons
6. **TransactionList** - Shows recent transactions with filter and export options

### Hooks

- **useApi** - Custom hook for fetching data with loading and error states

## Testing Coverage

The project includes comprehensive unit tests for:
- Component rendering and props validation
- User interactions (clicks, form submissions)
- API data fetching and error handling
- Currency formatting and data display
- Conditional rendering based on data states

### Test Files:
- `src/components/__tests__/Navbar.test.tsx`
- `src/components/__tests__/Sidebar.test.tsx`
- `src/components/__tests__/BalanceCard.test.tsx`
- `src/components/__tests__/RevenueChart.test.tsx`
- `src/components/__tests__/MetricsPanel.test.tsx`
- `src/components/__tests__/TransactionList.test.tsx`
- `src/hooks/__tests__/useApi.test.ts`

## Styling

The application uses Tailwind CSS with a custom color scheme:
- **Primary**: Black (#000000)
- **Secondary**: Orange (#ea580c)
- **Neutrals**: Gray scale for backgrounds and text

All components are styled with Tailwind utility classes for consistency and maintainability.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the Vite configuration
4. Your app will be deployed at a Vercel URL

### Deploy to Other Platforms

The `npm run build` command generates a `dist/` folder that can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## Development Tips

1. **Hot Module Replacement (HMR)** - Changes are reflected instantly during development
2. **TypeScript** - Full type checking for better development experience
3. **Testing** - Run tests in watch mode with `npm run test -- --watch`
4. **Debugging** - Use browser DevTools and React DevTools extension

## Troubleshooting

### npm install fails
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, then reinstall
- Ensure Node.js version is 16 or higher

### Port 3000 already in use
- Change port in `vite.config.ts` server configuration
- Or kill the process using port 3000

### Tests not running
- Ensure `vitest` is installed: `npm install`
- Check that test files follow the naming pattern: `*.test.tsx` or `*.test.ts`

## Performance Optimizations

- Lazy loading of components
- Memoization of expensive computations
- Efficient re-renders with React hooks
- Optimized bundle size with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, please check the test files for usage examples or refer to the component documentation in the code.
