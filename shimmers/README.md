# 🌟 Shimmers Cake Bakery Website

Welcome to **Shimmers** - a delightful and bubbly cake bakery website where every click sparkles with sweetness! ✨

## Features

### 🎨 Design & Aesthetics
- **Bubbly & Cute Theme**: Soft color palette with blue, pink, beige, yellow, and green
- **Smooth Animations**: Click animations, hover effects, and sparkle transitions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Interactive Elements**: Cute decorative stickers and emojis throughout

### 🛍️ Product Categories
1. **Cakes** (7 varieties)
   - Old School Chocolate Cake
   - Cookie and Cream Cake
   - Chocolate Crunch Cake
   - Buttery Caramel Cake
   - KitKat Cake
   - Chocolate Almond Cake
   - Strawberries Cake

2. **Cookies** (4 varieties)
   - Jeera Cookies
   - Coconut Cookies
   - Tutti Frutti Cookies
   - Oats Cookies

3. **Snacks** (3 varieties)
   - Crispy Rusks
   - Pastry Rolls
   - Kharis

4. **Desserts** (2 varieties)
   - Orange French Cream
   - Brownie

5. **Pastries** (3 varieties)
   - Danish Pastry
   - Croissant
   - Eclair

6. **Beverages** (2 varieties)
   - Frooti
   - Potato Chips

7. **Specials** (3 varieties)
   - Cream Rolls
   - Glass Cake
   - Cake Pops

### 🎯 Key Functionality

#### Product Details Page
- High-quality product imagery with cute stickers
- Detailed ingredients list with allergen alerts
- Product descriptions and specifications

#### Customization Options
- **Weight/Size Selection**: Multiple size options for each product
- **Flavor Choices**: Different base and topping flavors
- **Add-ons**: Enhance your order with toppings and extras
- **Quantity Control**: Order multiple units

#### Shopping Cart
- Add/remove items easily
- Adjust quantities on the fly
- Visual cart counter in navigation
- Persistent cart (saves to browser)

#### Checkout Page
- **Discount Code System**: Apply special discount codes
  - SWEET20 (20% off)
  - SHIMMER15 (15% off)
  - CAKE30 (30% off)
  - PINK25 (25% off)
  - FRESH10 (10% off)
- Order summary with calculated totals
- Cute discount options display

#### Payment Page
- **Order Type Selection**: Delivery or Pickup
- **Delivery Address Form**: Complete address collection
- **Payment Methods**:
  - Credit/Debit Card
  - UPI
- **Special Instructions**: Space for dietary preferences and special requests
- Order summary with total calculation

#### Order Confirmation
- Order number generation
- Sparkle animation on successful order
- Estimated delivery time
- Complete order details recap

### 🌐 Bakery Information
- **Address**: 123 Sweet Street, Bake City, BC 12345
- **Phone**: +1 (555) 123-4567
- **Email**: hello@shimmers.com
- **Hours**: Monday - Sunday, 9 AM - 9 PM
- Address prominently displayed on home page and all pages

## Getting Started

### Prerequisites
- Node.js (version 12 or higher)

### Installation & Running

1. Navigate to the project directory:
   ```bash
   cd shimmers
   ```

2. Start the server:
   ```bash
   node server.js
   ```

3. Open your browser and go to:
   ```
   http://localhost:3000
   ```

### File Structure
```
shimmers/
├── index.html          # Main landing page
├── styles.css          # All styling and animations
├── script.js           # All functionality and interactivity
├── server.js           # Simple Node.js HTTP server
└── README.md           # This file
```

## How to Use

### 1. **Browsing Products**
   - Click on any category card from the home page (Cakes, Cookies, etc.)
   - Browse all items in that category
   - Click "View Details" to see full product information

### 2. **Customizing Your Order**
   - On product detail page, select your preferred:
     - Weight/Size
     - Base Flavor
     - Add-ons (checkboxes)
     - Quantity
   - Click "Add to Cart" - watch for the sparkle animation!

### 3. **Managing Your Cart**
   - View cart by clicking the cart icon in the navigation
   - Adjust quantities with +/- buttons
   - Remove items with the Remove button
   - See real-time total calculations

### 4. **Applying Discounts**
   - On checkout page, enter or click preset discount codes
   - Discount amount will be calculated immediately
   - Try: SWEET20, SHIMMER15, CAKE30, PINK25, FRESH10

### 5. **Completing Your Order**
   - Choose delivery or pickup
   - Enter your details (name, address, phone)
   - Select payment method
   - Add special instructions if needed
   - Review order summary
   - Click "Place Order & Pay" to complete

### 6. **Order Confirmation**
   - Receive order number and confirmation
   - See estimated delivery time
   - All details are displayed for reference

## Animations & Special Effects

### Click Animations
- Sparkle effect when adding items to cart
- Button pulse on hover and click
- Card lift animations on product listings

### Hover Effects
- Category cards lift and scale
- Product icons bounce and rotate
- Navigation links highlight with background change
- Smooth transitions throughout

### Decorative Animations
- Floating logo with rotation
- Bouncing category icons
- Rotating stickers on product images
- Sparkle elements throughout the design

## Color Palette

- **Primary Blue**: #6B9BD1 - Main accent color
- **Primary Pink**: #FF69B4 - Secondary accent
- **Primary Beige**: #F5E6D3 - Soft background
- **Primary Yellow**: #FFD700 - Highlights and accents
- **Primary Green**: #98D98E - Positive actions

## Data Persistence

- **Cart Storage**: Uses browser's localStorage
- **Discount Tracking**: Session-based (clears after order completion)
- **Order Data**: Displayed on confirmation page (would integrate with backend for persistence)

## Mobile Responsiveness

The website is fully responsive with:
- Flexible grid layouts
- Mobile-optimized navigation
- Touch-friendly buttons and controls
- Adaptive font sizes
- Optimized breakpoints

## Keyboard Navigation

- Tab through interactive elements
- Enter/Space to activate buttons
- All form inputs are keyboard accessible

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Future Enhancements

Potential additions:
- Backend integration for real order storage
- User authentication and accounts
- Order tracking system
- Review and rating system
- Seasonal special products
- Recipe suggestions based on purchases
- Live chat support
- Photo upload for custom cake designs

## Customization

### Adding More Products
Edit the `products` object in `script.js`:
```javascript
const products = {
    categoryName: [
        {
            id: 'unique-id',
            name: 'Product Name',
            price: 50,
            emoji: '🍰',
            sticker: '✨',
            // ... other properties
        }
    ]
}
```

### Changing Colors
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #6B9BD1;
    --primary-pink: #FF69B4;
    /* ... other colors */
}
```

### Updating Contact Info
Modify the contact details in:
- `index.html` (address section)
- All page templates in `script.js`

## Support

For issues or questions about the website, contact:
- **Email**: hello@shimmers.com
- **Phone**: +1 (555) 123-4567

---

Made with ✨ love and CSS magic. Enjoy your Shimmers experience!

**Shimmers Cake Bakery** © 2026 - Where Every Bite Sparkles with Sweetness ✨
