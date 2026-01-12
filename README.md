# Magna Care - Premium Men's Skincare E-Commerce Website

A modern, responsive e-commerce website for Magna Care, a premium men's skincare brand. Built with React, Vite, and Tailwind CSS.

![Magna Care](https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=400&fit=crop)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Pages](#available-pages)
- [Key Functionality](#key-functionality)
- [Customization](#customization)

## ✨ Features

- **Responsive Design**: Mobile-first approach, works seamlessly on all devices
- **Product Catalog**: Browse premium men's skincare products with detailed information
- **Shopping Cart**: Add, remove, and update product quantities
- **Checkout Simulation**: Complete checkout flow with form validation
- **Consultation Booking**: Interactive calendar and time slot selection
- **Contact Form**: Get in touch with the support team
- **Modern UI**: Clean, professional design with smooth transitions
- **State Management**: React Context API for global cart state
- **Client-side Routing**: Fast navigation with React Router

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **State Management**: React Context API + useState
- **Icons**: Heroicons (via SVG)
- **Fonts**: Google Fonts (Inter)

## 📁 Project Structure

```
magna/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with cart indicator
│   │   ├── Footer.jsx          # Footer with links and info
│   │   └── ProductCard.jsx     # Reusable product display card
│   ├── pages/
│   │   ├── Home.jsx            # Homepage with hero and featured products
│   │   ├── Products.jsx        # Full product catalog
│   │   ├── Cart.jsx            # Shopping cart page
│   │   ├── Checkout.jsx        # Checkout form and order summary
│   │   ├── BookConsultation.jsx # Consultation booking system
│   │   └── Contact.jsx         # Contact form
│   ├── context/
│   │   └── CartContext.jsx     # Global cart state management
│   ├── data/
│   │   └── products.js         # Mock product data
│   ├── App.jsx                 # Main app component with routes
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd magna
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📄 Available Pages

### 1. Homepage (`/`)
- Eye-catching hero section with brand introduction
- Call-to-action buttons for shopping and booking consultations
- Featured products showcase (3 products)
- Benefits section highlighting brand values

### 2. Products (`/products`)
- Complete product catalog (6 products)
- Product cards with images, descriptions, and prices
- "Add to Cart" functionality on each product

### 3. Shopping Cart (`/cart`)
- List of all items in cart
- Quantity controls (increase/decrease)
- Remove item functionality
- Subtotal and total price calculation
- Free shipping indicator
- Proceed to checkout button
- Empty cart state with call-to-action

### 4. Checkout (`/checkout`)
- Shipping information form
- Order summary sidebar
- Form validation
- Success confirmation screen
- Auto-redirect after successful order

### 5. Book Consultation (`/book-consultation`)
- Personal information form
- Interactive date picker (next 60 days)
- Available time slot selection
- Skin concerns textarea
- Booking confirmation with details
- Information about what to expect

### 6. Contact (`/contact`)
- Contact form with validation
- Contact information cards (email, phone, address)
- Business hours display
- Success message after submission

## 🔑 Key Functionality

### Cart Management

The shopping cart uses React Context API for global state management:

```javascript
// Adding to cart
const { addToCart } = useCart();
addToCart(product);

// Updating quantity
const { updateQuantity } = useCart();
updateQuantity(productId, newQuantity);

// Getting cart total
const { getCartTotal } = useCart();
const total = getCartTotal();
```

### Product Data

Products are stored in `/src/data/products.js`:

```javascript
{
  id: 1,
  name: 'Product Name',
  description: 'Product description',
  price: 245000, // in IDR
  image: 'image-url',
  category: 'category-name'
}
```

### Price Formatting

All prices are displayed in Indonesian Rupiah (IDR):

```javascript
const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};
```

## 🎨 Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Update these values
    600: '#0284c7',
    700: '#0369a1',
    // ...
  }
}
```

### Products

Add or modify products in `/src/data/products.js`:

```javascript
export const products = [
  {
    id: 7,
    name: 'Your New Product',
    description: 'Product description',
    price: 299000,
    image: 'https://your-image-url.com',
    category: 'category'
  },
  // ... existing products
];
```

### Business Information

Update contact details in `/src/components/Footer.jsx` and `/src/pages/Contact.jsx`.

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌟 Features Highlights

1. **No Backend Required**: All data is mock/static - perfect for demonstration
2. **No External Dependencies**: Minimal package requirements
3. **Production Ready**: Optimized build with Vite
4. **SEO Friendly**: Semantic HTML structure
5. **Accessibility**: Proper labels and ARIA attributes
6. **Modern UI/UX**: Smooth transitions and hover effects
7. **Clean Code**: Well-commented and organized

## 📝 Notes

- This is a frontend-only application
- No real payment processing
- No database connection
- All form submissions are simulated
- Cart data is stored in React state (resets on page refresh)
- Images are sourced from Unsplash

## 🤝 Contributing

This is a capstone project for educational purposes. Feel free to fork and modify as needed.

## 📄 License

This project is created for educational purposes.

---

**Magna Care** - Premium Skincare for Men 💼✨
