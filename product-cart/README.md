# 🛒 Redux Cart Practice - Product Management System

A simple e-commerce product cart application built with **React**, **TypeScript**, **Redux**, and **Vite** for learning and practicing Redux state management.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Redux Architecture](#redux-architecture)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Key Concepts](#key-concepts)
- [Development](#development)

---

## 🎯 Overview

This is a **learning project** focused on understanding **Redux state management** through a practical product cart system. The application demonstrates core Redux concepts including actions, reducers, store, and selectors in a real-world scenario.

---

## ✨ Features

### Product Management

- ✅ Create products with name, price, image, and quantity
- ✅ View all products in a responsive grid layout
- ✅ Real-time stock tracking
- ✅ Update and delete products

### Shopping Cart

- ✅ Add products to cart
- ✅ Increase/decrease item quantities
- ✅ Remove items from cart
- ✅ Automatic stock synchronization
- ✅ Real-time cart total calculation
- ✅ Product images in cart view

### UI Features

- 🎨 Modern, colorful Tailwind-inspired design
- 📱 Responsive layout (desktop & mobile)
- 🖼️ Product image support with fallback
- 🔴 "Out of Stock" state handling
- 📊 Cart summary with totals
- 🧭 Multi-page navigation (Products & Cart)

---

## 🛠️ Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Redux** - State Management
- **React Redux** - React bindings for Redux
- **React Router DOM** - Client-side routing
- **Vite** - Build tool & dev server
- **CSS3** - Styling

---

## 📁 Project Structure

```
product-cart/
├── src/
│   ├── components/           # React components
│   │   ├── Cart.tsx         # Shopping cart with quantity controls
│   │   ├── CartItem.tsx     # Individual cart item (deprecated)
│   │   ├── CreateProduct.tsx # Product creation form
│   │   ├── Header.tsx       # App header with navigation
│   │   ├── Navigation.tsx   # Navigation links
│   │   └── ProductList.tsx  # Product grid display
│   │
│   ├── pages/               # Page components
│   │   ├── ProductsPage.tsx # Main products page
│   │   └── CartPage.tsx     # Cart page
│   │
│   ├── redux/               # Redux state management
│   │   ├── store.ts         # Redux store configuration
│   │   ├── rootReducers.ts  # Combined reducers
│   │   │
│   │   ├── product/         # Product slice
│   │   │   ├── actions.ts      # Product action creators
│   │   │   ├── actionTypes.ts  # Action type constants
│   │   │   ├── reducers.ts     # Product reducer
│   │   │   └── initialState.ts # Initial product state
│   │   │
│   │   └── cart/            # Cart slice
│   │       ├── actions.ts      # Cart action creators
│   │       ├── actionTypes.ts  # Action type constants
│   │       └── reducers.ts     # Cart reducer
│   │
│   ├── types.ts             # TypeScript type definitions
│   ├── App.tsx              # Root component with routing
│   ├── App.css              # Application styles
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

---

## 🔄 Redux Architecture

### State Structure

```typescript
{
  products: Product[],  // List of all products
  carts: CartItem[]     // Shopping cart items
}
```

### Product Slice

**State Shape:**

```typescript
Product {
  id: string
  name: string
  price: number
  image: string
  quantity: number  // Stock quantity
}
```

**Actions:**

- `ADD_PRODUCT` - Create a new product
- `UPDATE_PRODUCT` - Update product details or stock
- `DELETE_PRODUCT` - Remove a product

### Cart Slice

**State Shape:**

```typescript
CartItem {
  product: Product
  quantity: number  // Cart quantity
}
```

**Actions:**

- `ADD_TO_CART` - Add product to cart (or increase if exists)
- `REMOVE_FROM_CART` - Remove item from cart
- `INCREASE_QUANTITY` - Increase cart item quantity
- `DECREASE_QUANTITY` - Decrease cart item quantity
- `UPDATE_CART_ITEM` - Update cart item details
- `CLEAR_CART` - Empty the entire cart

### Action Flow Examples

#### Adding to Cart:

```
User clicks "Add to Cart"
  ↓
Dispatch addToCart(product)
  ↓
Cart reducer adds item or increases quantity
  ↓
Dispatch updateProduct() to reduce stock
  ↓
Product reducer updates stock quantity
```

#### Increasing Quantity:

```
User clicks "+"
  ↓
Dispatch increaseQuantity(productId)
  ↓
Cart reducer increases cart quantity
  ↓
Dispatch updateProduct() to reduce stock
  ↓
Product reducer decreases stock quantity
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd product-cart
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser:

```
http://localhost:5173
```

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## 📖 Usage Guide

### Creating a Product

1. Navigate to the **Products** page
2. Fill in the form on the left:
   - **Product Name** (e.g., "Laptop")
   - **Price** (e.g., 999.99)
   - **Image URL** (e.g., https://example.com/laptop.jpg)
   - **Quantity** (e.g., 10 - initial stock)
3. Click **"Create Product"**
4. Product appears in the grid on the right

### Adding to Cart

1. Browse products in the grid
2. Click **"Add to Cart"** on any product
3. Product stock decreases by 1
4. Item appears in cart (check navigation badge)
5. When stock reaches 0, button shows **"Out of Stock"**

### Managing Cart

1. Click **"Cart"** in navigation
2. View all cart items with images
3. **Increase (+)**: Adds 1 to cart, removes 1 from stock
4. **Decrease (-)**: Removes 1 from cart, adds 1 to stock
5. **Remove**: Removes item, returns all quantity to stock
6. View **Total Items** and **Total Price** at bottom

---

## 🧠 Key Concepts

### Redux State Management

This project demonstrates:

1. **Single Source of Truth**: All state lives in one Redux store
2. **Immutability**: State is never mutated, always replaced
3. **Action-Reducer Pattern**: Actions describe what happened, reducers specify state changes
4. **Separation of Concerns**: Products and cart are separate slices

### Stock Synchronization

The app maintains consistency between product stock and cart quantities:

- Adding to cart → reduces product stock
- Increasing cart quantity → reduces product stock
- Decreasing cart quantity → increases product stock
- Removing from cart → returns full quantity to stock

### TypeScript Integration

All Redux actions, state, and components are fully typed:

```typescript
// Type-safe selectors
const products = useSelector((state: RootState) => state.products);

// Type-safe dispatch
dispatch(addToCart(product));
```

---

## 🔧 Development

### Expanding the ESLint Configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

### Adding Features

Ideas to extend this project:

- [ ] Persist cart to localStorage
- [ ] Add product search/filter
- [ ] Implement product categories
- [ ] Add user authentication
- [ ] Implement Redux Toolkit (modern Redux)
- [ ] Add Redux DevTools integration
- [ ] Create selectors with Reselect
- [ ] Add unit tests with Vitest
- [ ] Implement optimistic updates
- [ ] Add loading states

---

## 📝 Learning Outcomes

By building this project, you'll learn:

- ✅ How to structure a Redux application
- ✅ Creating actions and action creators
- ✅ Writing reducers with proper immutability
- ✅ Connecting React components to Redux
- ✅ Using `useSelector` and `useDispatch` hooks
- ✅ Managing related state across multiple slices
- ✅ Handling complex state updates
- ✅ TypeScript with Redux best practices

---

## 🤝 Contributing

This is a learning project. Feel free to:

- Add new features
- Improve the code structure
- Enhance the UI/UX
- Add tests
- Update documentation

---

## 📄 License

MIT License - feel free to use this project for learning purposes.

---

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- State management with [Redux](https://redux.js.org/)
- UI inspiration from modern e-commerce sites
- Created as a Redux learning resource

---

**Happy Learning! 🎓**
