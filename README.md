# POS System

A point-of-sale system built with Next.js, React, and Zustand for inventory and cart management.

## Features

- **Admin Dashboard**: Manage products (create, update, delete)
- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Role-based access (admin/user)
- **State Management**: Zustand with localStorage persistence
- **Responsive UI**: Tailwind CSS styling
- **Fully Tested**: 65 unit tests with Jest and React Testing Library

## Tech Stack

- **Next.js 16.1.6** with React 19.2.3
- **TypeScript** for type safety
- **Zustand 5.0.11** for state management
- **Tailwind CSS 4** for styling
- **Jest & React Testing Library** for testing

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm start
```

## Testing

```bash
npm test              # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## Project Structure

```
app/                  # Next.js app directory
├── (auth)/          # Authentication pages
├── (shop)/          # Shop pages & layouts
components/         # Reusable React components
store/             # Zustand stores & tests
services/          # API/data service layer
lib/               # Utilities & types
data/              # Mock data
```

## Routes

- `/` - Home page
- `/login` - User login
- `/products` - Product catalog
- `/cart` - Shopping cart
- `/admin` - Admin dashboard (admin only)

## State Stores

- **authStore**: User authentication & role management
- **cartStore**: Shopping cart operations
- **productStore**: Product CRUD & async state
