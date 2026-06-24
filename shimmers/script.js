// ========== PRODUCT DATA ==========
const products = {
    cakes: [
        {
            id: 'cake-1',
            name: 'Old School Chocolate Cake [450g]',
            price: 510,
            emoji: '🍰',
            sticker: '🍫',
            description: 'Classic chocolate cake with layers of fudgy goodness',
            ingredients: ['Cocoa powder', 'Eggs', 'Butter', 'Flour', 'Sugar'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['0.45 kg', '1 kg', '1.5 kg'],
            flavors: ['Dark Chocolate', 'Milk Chocolate', 'White Chocolate'],
            addons: ['Chocolate Chips', 'Sprinkles', 'Macarons', 'Gold Leaf']
        },
        {
            id: 'cake-2',
            name: 'Cookie and Cream Cake [450g]',
            price: 510,
            emoji: '🍰',
            sticker: '🍪',
            description: 'Smooth vanilla cake filled with crushed cookies and cream',
            ingredients: ['Vanilla', 'Cookies', 'Cream', 'Eggs', 'Flour'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Vanilla', 'Cookies & Cream', 'Cookie Dough'],
            addons: ['Cookies Crumble', 'Chocolate Shavings', 'Whipped Cream']
        },
        {
            id: 'cake-3',
            name: 'Chocolate Crunch Cake [450g]',
            price: 550,
            emoji: '🍰',
            sticker: '✨',
            description: 'Crunchy textured chocolate cake with caramelized coating',
            ingredients: ['Chocolate', 'Crispy Cereal', 'Butter', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Dark Chocolate', 'Milk Chocolate'],
            addons: ['Caramel Drizzle', 'Nuts', 'Chocolate Pearls']
        },
        {
            id: 'cake-4',
            name: 'Buttery Caramel Cake',
            price: 48,
            emoji: '🍰',
            sticker: '🟡',
            description: 'Rich caramel cake with smooth caramel frosting',
            ingredients: ['Butter', 'Caramel', 'Eggs', 'Sugar', 'Flour'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Classic Caramel', 'Salted Caramel', 'Burnt Caramel'],
            addons: ['Caramel Sauce', 'Pecans', 'Sea Salt']
        },
        {
            id: 'cake-5',
            name: 'KitKat Cake',
            price: 55,
            emoji: '🍰',
            sticker: '🍫',
            description: 'Delightful cake covered with chunky KitKat pieces',
            ingredients: ['Chocolate', 'KitKat', 'Eggs', 'Butter', 'Sugar'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Classic Chocolate', 'Hazelnut'],
            addons: ['Extra KitKats', 'Chocolate Mousse', 'Chocolate Ganache']
        },
        {
            id: 'cake-6',
            name: 'Chocolate Almond Cake',
            price: 54,
            emoji: '🍰',
            sticker: '🌰',
            description: 'Nutty chocolate cake with ground almonds',
            ingredients: ['Almonds', 'Chocolate', 'Eggs', 'Butter', 'Cocoa'],
            allergens: 'Contains: Eggs, Dairy, Tree Nuts, Gluten-free available',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Dark Chocolate Almond', 'Milk Chocolate Almond'],
            addons: ['Almond Flakes', 'Chocolate Drizzle', 'Marzipan']
        },
        {
            id: 'cake-7',
            name: 'Strawberry Cake',
            price: 52,
            emoji: '🍰',
            sticker: '🍓',
            description: 'Fresh and fruity strawberry cake with real berries',
            ingredients: ['Strawberries', 'Vanilla', 'Eggs', 'Cream', 'Flour'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['0.5 kg', '1 kg', '1.5 kg'],
            flavors: ['Fresh Strawberry', 'Strawberry Cheesecake'],
            addons: ['Extra Strawberries', 'Whipped Cream', 'Chocolate Coating']
        }
    ],
    cookies: [
        {
            id: 'cookie-1',
            name: 'Jeera Cookies',
            price: 12,
            emoji: '🍪',
            sticker: '✨',
            description: 'Aromatic cookies infused with cumin seeds',
            ingredients: ['Flour', 'Cumin', 'Butter', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['250g', '500g', '1kg'],
            flavors: ['Classic Jeera'],
            addons: ['Extra Cumin', 'Sea Salt']
        },
        {
            id: 'cookie-2',
            name: 'Coconut Cookies',
            price: 14,
            emoji: '🍪',
            sticker: '🥥',
            description: 'Chewy coconut cookies with shredded coconut',
            ingredients: ['Coconut', 'Flour', 'Butter', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['250g', '500g', '1kg'],
            flavors: ['Pure Coconut', 'Chocolate Coconut'],
            addons: ['Coconut Shreds', 'Chocolate Chips']
        },
        {
            id: 'cookie-3',
            name: 'Tutti Frutti Cookies',
            price: 15,
            emoji: '🍪',
            sticker: '🌈',
            description: 'Colorful cookies loaded with mixed dried fruits',
            ingredients: ['Mixed Fruits', 'Flour', 'Butter', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['250g', '500g', '1kg'],
            flavors: ['Tutti Frutti', 'Tutti Frutti Chocolate'],
            addons: ['Extra Fruits', 'Chocolate Drizzle']
        },
        {
            id: 'cookie-4',
            name: 'Oats Cookies',
            price: 13,
            emoji: '🍪',
            sticker: '🌾',
            description: 'Healthy oat cookies with wholesome goodness',
            ingredients: ['Oats', 'Flour', 'Butter', 'Sugar', 'Honey'],
            allergens: 'Contains: Dairy, Gluten, Oats',
            weights: ['250g', '500g', '1kg'],
            flavors: ['Plain Oats', 'Honey Oats', 'Chocolate Oats'],
            addons: ['Chocolate Chips', 'Dried Fruits', 'Nuts']
        }
    ],
    snacks: [
        {
            id: 'snack-1',
            name: 'Crispy Rusks',
            price: 10,
            emoji: '🥖',
            sticker: '✨',
            description: 'Twice-baked crispy rusks perfect for dipping',
            ingredients: ['Flour', 'Butter', 'Sugar', 'Eggs', 'Salt'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['200g', '400g', '600g'],
            flavors: ['Plain', 'Sugar Coated'],
            addons: ['Chocolate Coating', 'Cinnamon']
        },
        {
            id: 'snack-2',
            name: 'Pastry Rolls',
            price: 12,
            emoji: '🥐',
            sticker: '🌀',
            description: 'Flaky pastry rolls with delicious fillings',
            ingredients: ['Pastry', 'Butter', 'Jam', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['200g', '400g', '600g'],
            flavors: ['Jam', 'Chocolate', 'Almond'],
            addons: ['Powdered Sugar', 'Icing']
        },
        {
            id: 'snack-3',
            name: 'Kharis',
            price: 11,
            emoji: '🌾',
            sticker: '🎉',
            description: 'Traditional Indian snack - sweet and crunchy',
            ingredients: ['Flour', 'Ghee', 'Sugar', 'Nuts', 'Spices'],
            allergens: 'Contains: Dairy, Gluten, Tree Nuts',
            weights: ['250g', '500g', '1kg'],
            flavors: ['Classic', 'Cardamom', 'Almond'],
            addons: ['Extra Nuts', 'Gold Leaf']
        }
    ],
    specials: [
        {
            id: 'special-1',
            name: 'Cream Rolls',
            price: 30,
            emoji: '🍤',
            sticker: '🌟',
            description: 'Delicate rolls filled with fresh cream',
            ingredients: ['Pastry', 'Cream', 'Sugar', 'Eggs', 'Vanilla'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['300g', '600g'],
            flavors: ['Vanilla', 'Chocolate', 'Strawberry'],
            addons: ['Chocolate Drizzle', 'Toppings']
        },
        {
            id: 'special-2',
            name: 'Glass Cake',
            price: 65,
            emoji: '🍰',
            sticker: '💎',
            description: 'Stunning transparent glass cake with layers',
            ingredients: ['Gelatin', 'Fruit', 'Cream', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['800g', '1kg'],
            flavors: ['Mixed Fruit', 'Mango', 'Strawberry'],
            addons: ['Edible Glitter', 'Fresh Fruits']
        },
        {
            id: 'special-3',
            name: 'Cake Pops',
            price: 20,
            emoji: '🍭',
            sticker: '🎨',
            description: 'Bite-sized colorful cake pops on sticks',
            ingredients: ['Cake', 'Frosting', 'Chocolate', 'Sprinkles'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['250g (6pcs)', '500g (12pcs)'],
            flavors: ['Assorted', 'Chocolate', 'Vanilla'],
            addons: ['Custom Designs', 'Gold Coating']
        }
    ],
    beverages: [
        {
            id: 'bev-1',
            name: 'Frooti',
            price: 5,
            emoji: '🧃',
            sticker: '🥭',
            description: 'Refreshing mango beverage',
            ingredients: ['Mango Juice', 'Water', 'Sugar', 'Citric Acid'],
            allergens: 'None',
            weights: ['250ml', '500ml', '1L'],
            flavors: ['Mango'],
            addons: ['Ice', 'Extra Sugar Syrup']
        },
        {
            id: 'bev-2',
            name: 'Potato Chips',
            price: 6,
            emoji: '🍟',
            sticker: '🧂',
            description: 'Crispy salted or flavored potato chips',
            ingredients: ['Potatoes', 'Oil', 'Salt', 'Spices'],
            allergens: 'May contain traces of Tree Nuts',
            weights: ['100g', '200g', '500g'],
            flavors: ['Salted', 'Masala', 'Cheese'],
            addons: []
        }
    ],
    desserts: [
        {
            id: 'dessert-1',
            name: 'Orange French Cream',
            price: 18,
            emoji: '🍮',
            sticker: '🍊',
            description: 'Silky orange-flavored French dessert',
            ingredients: ['Eggs', 'Cream', 'Orange', 'Sugar', 'Butter'],
            allergens: 'Contains: Eggs, Dairy',
            weights: ['250g', '500g'],
            flavors: ['Fresh Orange', 'Orange Chocolate'],
            addons: ['Orange Zest', 'Caramel Sauce']
        },
        {
            id: 'dessert-2',
            name: 'Brownie',
            price: 12,
            emoji: '🍫',
            sticker: '⭐',
            description: 'Fudgy and moist chocolate brownie',
            ingredients: ['Chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour'],
            allergens: 'Contains: Eggs, Dairy, Gluten, Tree Nuts',
            weights: ['100g', '200g', '500g'],
            flavors: ['Dark Chocolate', 'Milk Chocolate', 'Walnut'],
            addons: ['Vanilla Ice Cream', 'Chocolate Sauce']
        }
    ],
    pastries: [
        {
            id: 'pastry-1',
            name: 'Danish Pastry',
            price: 8,
            emoji: '🥐',
            sticker: '🌟',
            description: 'Buttery layered Danish pastry with jam',
            ingredients: ['Pastry', 'Butter', 'Jam', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['100g', '300g', '600g'],
            flavors: ['Apple', 'Cherry', 'Apricot'],
            addons: ['Extra Jam', 'Nuts', 'Icing']
        },
        {
            id: 'pastry-2',
            name: 'Croissant',
            price: 9,
            emoji: '🥐',
            sticker: '✨',
            description: 'Classic French croissant with flaky layers',
            ingredients: ['Pastry', 'Butter', 'Yeast', 'Salt', 'Sugar'],
            allergens: 'Contains: Dairy, Gluten',
            weights: ['100g', '300g', '600g'],
            flavors: ['Plain', 'Chocolate', 'Almond'],
            addons: ['Chocolate Filling', 'Jam Filling']
        },
        {
            id: 'pastry-3',
            name: 'Eclair',
            price: 10,
            emoji: '🍌',
            sticker: '🎂',
            description: 'Crispy choux pastry filled with cream',
            ingredients: ['Choux Pastry', 'Cream', 'Chocolate', 'Sugar', 'Eggs'],
            allergens: 'Contains: Eggs, Dairy, Gluten',
            weights: ['100g', '300g', '500g'],
            flavors: ['Chocolate', 'Coffee', 'Vanilla'],
            addons: ['Pistachio', 'Caramel']
        }
    ]
};

// Discount codes
const discountCodes = {
    'SWEET20': 0.20,
    'SHIMMER15': 0.15,
    'CAKE30': 0.30,
    'PINK25': 0.25,
    'FRESH10': 0.10
};

// ========== STATE MANAGEMENT ==========
let cart = [];
let currentCategory = '';
let currentProduct = null;
let appliedDiscount = 0;
let appliedDiscountCode = '';

// ========== LOCAL STORAGE ==========
function saveCart() {
    localStorage.setItem('shimmerCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('shimmerCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// ========== NAVIGATION ==========
function navigateTo(category) {
    currentCategory = category;
    loadProductListing();
}

function loadHome() {
    window.location.href = 'index.html';
}

function loadProductListing() {
    const categoryProducts = products[currentCategory] || [];
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - ${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" id="cartBtn" class="cart-link" onclick="goToCart(event)">🛒 Cart <span id="cartCount" class="cart-count">${cart.length}</span></a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Product Listing -->
    <section class="product-listing">
        <div class="container">
            <h2>${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}</h2>
            <div class="product-grid">
                ${categoryProducts.map((product, index) => `
                    <div class="product-card" onclick="viewProduct('${product.id}', '${currentCategory}')" style="animation-delay: ${index * 0.1}s">
                        <div class="product-image">
                            ${product.emoji}
                            <div class="product-sticker">${product.sticker}</div>
                        </div>
                        <div class="product-info">
                            <h3>${product.name}</h3>
                            <p class="product-description">${product.description}</p>
                            <p class="product-price">₹${product.price}</p>
                            <button class="btn" onclick="viewProduct('${product.id}', '${currentCategory}'); event.stopPropagation();">View Details</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        function goHome() {
            window.location.href = 'index.html';
        }
        function goToCart(e) {
            e.preventDefault();
            goToCartPage();
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

function viewProduct(productId, category) {
    currentCategory = category;
    const categoryProducts = products[category] || [];
    currentProduct = categoryProducts.find(p => p.id === productId);
    
    if (!currentProduct) return;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - ${currentProduct.name}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" id="cartBtn" class="cart-link" onclick="goToCart(event)">🛒 Cart <span id="cartCount" class="cart-count">${cart.length}</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="product-listing">
        <div class="container">
            <button class="btn" onclick="goBack()" style="margin-bottom: 20px;">← Back</button>
        </div>
    </section>

    <!-- Product Detail -->
    <section class="product-detail-container">
        <div class="product-detail-image">
            ${currentProduct.emoji}
            <div class="product-detail-sticker">${currentProduct.sticker}</div>
        </div>

        <div class="product-detail-info">
            <h2>${currentProduct.name}</h2>
            <p class="product-detail-price">₹${currentProduct.price}</p>

            <div class="product-details">
                <h3>📋 Details</h3>
                <p>${currentProduct.description}</p>
            </div>

            <div class="product-details">
                <h3>⚠️ Ingredients & Allergens</h3>
                <ul>
                    ${currentProduct.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
                <p><strong>${currentProduct.allergens}</strong></p>
            </div>

            <div class="customization-section">
                <h3>🎨 Customize Your Order</h3>
                
                <div class="form-group">
                    <label for="weight">Select Weight/Size:</label>
                    <select id="weight">
                        ${currentProduct.weights.map(w => `<option value="${w}">${w}</option>`).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label for="flavor">Select Base Flavor:</label>
                    <select id="flavor">
                        ${currentProduct.flavors.map(f => `<option value="${f}">${f}</option>`).join('')}
                    </select>
                </div>

                ${currentProduct.addons.length > 0 ? `
                <div class="form-group">
                    <label>Add-ons:</label>
                    <div class="addon-options">
                        ${currentProduct.addons.map(addon => `
                            <div class="addon-checkbox">
                                <input type="checkbox" value="${addon}" id="addon-${addon}">
                                <label for="addon-${addon}" style="margin: 0; cursor: pointer;">${addon}</label>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                <div class="form-group">
                    <label for="quantity">Quantity:</label>
                    <input type="number" id="quantity" value="1" min="1" max="10">
                </div>

                <button class="btn" onclick="addToCart()" style="width: 100%; padding: 12px; font-size: 16px;">Add to Cart 🛒</button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        const currentProduct = ${JSON.stringify(currentProduct)};
        
        function goHome() {
            window.location.href = 'index.html';
        }
        
        function goToCart(e) {
            e.preventDefault();
            goToCartPage();
        }

        function goBack() {
            navigateTo('${category}');
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

function addToCart() {
    if (!currentProduct) return;

    const weight = document.getElementById('weight').value;
    const flavor = document.getElementById('flavor').value;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    
    const addons = Array.from(document.querySelectorAll('.addon-checkbox input:checked'))
        .map(checkbox => checkbox.value);

    const cartItem = {
        id: currentProduct.id + Date.now(),
        ...currentProduct,
        weight,
        flavor,
        quantity,
        addons,
        customPrice: currentProduct.price + (addons.length * 5)
    };

    cart.push(cartItem);
    saveCart();
    createSparkleAnimation();
    
    setTimeout(() => {
        alert(`✨ ${currentProduct.name} added to cart!`);
        goToCartPage();
    }, 300);
}

function createSparkleAnimation() {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 60px;
        height: 60px;
        background: radial-gradient(circle, var(--primary-yellow), var(--primary-pink));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        z-index: 9999;
        animation: sparkle 1s ease-out forwards;
        pointer-events: none;
    `;
    sparkle.textContent = '✨';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
}

function goToCartPage() {
    if (cart.length === 0) {
        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - Cart</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" class="cart-link">🛒 Cart <span id="cartCount" class="cart-count">0</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="cart-container">
        <div class="container">
            <h2 style="color: var(--dark-blue); margin-bottom: 40px;">Your Cart</h2>
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Start adding delicious items to your order!</p>
                <button class="btn" onclick="goHome()" style="margin-top: 20px;">Continue Shopping</button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        function goHome() {
            window.location.href = 'index.html';
        }
    </script>
</body>
</html>`;
        document.documentElement.innerHTML = html;
        return;
    }

    const cartItemsHtml = cart.map((item, index) => `
        <div class="cart-item" style="animation-delay: ${index * 0.05}s">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Weight: ${item.weight}</p>
                <p>Flavor: ${item.flavor}</p>
                ${item.addons.length > 0 ? `<p>Add-ons: ${item.addons.join(', ')}</p>` : ''}
            </div>
            <div class="cart-item-actions">
                <div class="qty-control">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <div style="text-align: right;">
                    <p style="font-weight: bold; color: var(--primary-pink);">₹${item.customPrice * item.quantity}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0);
    const discount = subtotal * appliedDiscount;
    const total = subtotal - discount;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - Cart</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" class="cart-link">🛒 Cart <span id="cartCount" class="cart-count">${cart.length}</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="cart-container">
        <div class="container">
            <h2 style="color: var(--dark-blue); margin-bottom: 30px;">Your Cart</h2>
            <div class="cart-items">
                ${cartItemsHtml}
            </div>

            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal:</span>
                    <span>₹${subtotal}</span>
                </div>
                ${appliedDiscountCode ? `
                <div class="summary-row">
                    <span>Discount (${appliedDiscountCode}):</span>
                    <span>-₹${discount.toFixed(2)}</span>
                </div>
                ` : ''}
                <div class="summary-row total">
                    <span>Total:</span>
                    <span>₹${total.toFixed(2)}</span>
                </div>
                <button class="checkout-btn" onclick="proceedToCheckout()">Proceed to Checkout →</button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        function goHome() {
            window.location.href = 'index.html';
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

function updateQuantity(index, change) {
    if (index >= 0 && index < cart.length) {
        cart[index].quantity += change;
        if (cart[index].quantity < 1) {
            cart.splice(index, 1);
        }
        saveCart();
        goToCartPage();
    }
}

function removeFromCart(index) {
    if (confirm('Remove this item from cart?')) {
        cart.splice(index, 1);
        saveCart();
        goToCartPage();
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0);
    const discount = subtotal * appliedDiscount;
    const total = subtotal - discount;

    const orderSummary = cart.map((item, index) => `
        <div class="order-item">
            <span>${index + 1}. ${item.name}</span>
            <span>₹${(item.customPrice * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - Checkout</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" onclick="goToCart(event)" class="cart-link">🛒 Cart <span id="cartCount" class="cart-count">${cart.length}</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="checkout-container">
        <div class="checkout-form">
            <h3>✨ Apply Discount</h3>
            <div class="discount-section">
                <h4>Have a discount code?</h4>
                <div class="discount-input">
                    <input type="text" id="discountCode" placeholder="Enter code...">
                    <button onclick="applyDiscount()">Apply</button>
                </div>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">Try: SWEET20, SHIMMER15, CAKE30, PINK25, FRESH10</p>
                <div class="discount-codes">
                    <button class="discount-code-btn" onclick="useDiscount('SWEET20')">SWEET20 (20%)</button>
                    <button class="discount-code-btn" onclick="useDiscount('SHIMMER15')">SHIMMER15 (15%)</button>
                    <button class="discount-code-btn" onclick="useDiscount('CAKE30')">CAKE30 (30%)</button>
                    <button class="discount-code-btn" onclick="useDiscount('PINK25')">PINK25 (25%)</button>
                </div>
            </div>
        </div>

        <div class="checkout-summary">
            <h3>Order Summary</h3>
            <div class="order-items">
                ${orderSummary}
            </div>
            <div style="background: white; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>Subtotal:</span>
                    <span>₹${subtotal.toFixed(2)}</span>
                </div>
                ${appliedDiscountCode ? `
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; color: var(--primary-green);">
                    <span>Discount (${appliedDiscountCode}):</span>
                    <span>-₹${discount.toFixed(2)}</span>
                </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; color: var(--primary-blue); border-top: 2px solid #eee; padding-top: 10px; margin-top: 10px;">
                    <span>Total:</span>
                    <span>₹${total.toFixed(2)}</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="proceedToPayment()" style="width: 100%; margin-top: 10px;">Continue to Payment →</button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        const currentDiscount = ${appliedDiscount};
        const currentDiscountCode = '${appliedDiscountCode}';
        
        function goHome() {
            window.location.href = 'index.html';
        }

        function goToCart(e) {
            e.preventDefault();
            goToCartPage();
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

function applyDiscount() {
    const code = document.getElementById('discountCode').value.toUpperCase();
    if (discountCodes[code]) {
        appliedDiscount = discountCodes[code];
        appliedDiscountCode = code;
        const subtotal = cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0);
        alert(`✨ Discount applied! You save ₹${(subtotal * appliedDiscount).toFixed(2)}`);
        proceedToCheckout();
    } else {
        alert('Invalid discount code!');
    }
}

function useDiscount(code) {
    appliedDiscount = discountCodes[code];
    appliedDiscountCode = code;
    applyDiscount();
}

function proceedToPayment() {
    const subtotal = cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0);
    const discount = subtotal * appliedDiscount;
    const total = subtotal - discount;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - Payment</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" class="cart-link">🛒 Cart <span id="cartCount" class="cart-count">${cart.length}</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="payment-container">
        <div class="payment-form">
            <h3>Complete Your Order</h3>

            <div class="form-section">
                <h4>Order Type</h4>
                <div class="order-type-selector">
                    <div class="order-type-option active" onclick="selectOrderType(this, 'delivery')">
                        📦 Delivery
                    </div>
                    <div class="order-type-option" onclick="selectOrderType(this, 'pickup')">
                        🏪 Pickup
                    </div>
                </div>
            </div>

            <div class="form-section" id="deliverySection">
                <h4>Delivery Address</h4>
                <div class="form-row">
                    <input type="text" placeholder="Full Name" id="customerName">
                    <input type="text" placeholder="Phone Number" id="customerPhone">
                </div>
                <div class="form-row full">
                    <input type="text" placeholder="Street Address" id="customerAddress">
                </div>
                <div class="form-row">
                    <input type="text" placeholder="City" id="customerCity">
                    <input type="text" placeholder="Postal Code" id="customerPostal">
                </div>
            </div>

            <div class="form-section">
                <h4>Payment Method</h4>
                <div class="payment-methods">
                    <div class="payment-method active" onclick="selectPaymentMethod(this, 'card')">
                        💳 Card
                    </div>
                    <div class="payment-method" onclick="selectPaymentMethod(this, 'upi')">
                        📱 UPI
                    </div>
                </div>
            </div>

            <div class="form-section" id="cardSection">
                <h4>Card Details</h4>
                <div class="form-row full">
                    <input type="text" placeholder="Card Number" id="cardNumber" maxlength="16">
                </div>
                <div class="form-row">
                    <input type="text" placeholder="MM/YY" id="cardExpiry" maxlength="5">
                    <input type="text" placeholder="CVV" id="cardCVV" maxlength="3">
                </div>
            </div>

            <div class="form-section" id="upiSection" style="display: none;">
                <h4>UPI ID</h4>
                <div class="form-row full">
                    <input type="text" placeholder="yourname@upi" id="upiId">
                </div>
            </div>

            <div class="form-section">
                <h4>Special Instructions (Optional)</h4>
                <textarea class="special-instructions" id="specialInstructions" placeholder="Any special requests or dietary preferences?"></textarea>
            </div>
        </div>

        <div class="payment-summary">
            <h3>Order Summary</h3>
            <div class="payment-summary-item">
                <span>Subtotal:</span>
                <span>₹${subtotal.toFixed(2)}</span>
            </div>
            ${appliedDiscountCode ? `
            <div class="payment-summary-item">
                <span>Discount (${appliedDiscountCode}):</span>
                <span>-₹${discount.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="payment-summary-item">
                <span>Delivery:</span>
                <span>₹50</span>
            </div>
            <div class="payment-summary-item total">
                <span>Total:</span>
                <span>₹${(total + 50).toFixed(2)}</span>
            </div>
            <button class="pay-btn" onclick="processPayment()">Place Order & Pay ✨</button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        loadCart();
        let selectedOrderType = 'delivery';
        let selectedPaymentMethod = 'card';

        function goHome() {
            window.location.href = 'index.html';
        }

        function selectOrderType(element, type) {
            document.querySelectorAll('.order-type-option').forEach(e => e.classList.remove('active'));
            element.classList.add('active');
            selectedOrderType = type;
            
            const deliverySection = document.getElementById('deliverySection');
            if (type === 'delivery') {
                deliverySection.style.display = 'block';
            } else {
                deliverySection.style.display = 'none';
            }
        }

        function selectPaymentMethod(element, method) {
            document.querySelectorAll('.payment-method').forEach(e => e.classList.remove('active'));
            element.classList.add('active');
            selectedPaymentMethod = method;

            const cardSection = document.getElementById('cardSection');
            const upiSection = document.getElementById('upiSection');

            if (method === 'card') {
                cardSection.style.display = 'block';
                upiSection.style.display = 'none';
            } else {
                cardSection.style.display = 'none';
                upiSection.style.display = 'block';
            }
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

function processPayment() {
    const orderType = document.querySelector('.order-type-option.active').textContent;
    const paymentMethod = document.querySelector('.payment-method.active').textContent;
    
    if (orderType.includes('Delivery')) {
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const address = document.getElementById('customerAddress').value;
        
        if (!name || !phone || !address) {
            alert('Please fill in all delivery details!');
            return;
        }
    }

    if (paymentMethod.includes('Card')) {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('cardExpiry').value;
        const cvv = document.getElementById('cardCVV').value;
        
        if (!cardNumber || !expiry || !cvv) {
            alert('Please fill in card details!');
            return;
        }
    } else {
        const upiId = document.getElementById('upiId').value;
        if (!upiId) {
            alert('Please enter UPI ID!');
            return;
        }
    }

    // Create sparkle animation
    const subtotal = cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0);
    const discount = subtotal * appliedDiscount;
    const total = subtotal - discount + 50;
    const orderNumber = 'SHM' + Date.now().toString().slice(-6);
    
    // Clear cart after payment
    localStorage.removeItem('shimmerCart');
    appliedDiscount = 0;
    appliedDiscountCode = '';

    showConfirmation(orderNumber, total);
}

function showConfirmation(orderNumber, total) {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shimmers - Order Confirmed!</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo" onclick="goHome()">
                    <span class="sparkle-icon">✨</span>
                    <h1>Shimmers</h1>
                </div>
                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="#" class="cart-link">🛒 Cart <span id="cartCount" class="cart-count">0</span></a>
                </div>
            </div>
        </div>
    </nav>

    <section class="confirmation-container">
        <div class="sparkle-burst">✨✨✨</div>
        <div class="confirmation-message">
            <h2>Order Confirmed! 🎉</h2>
            <p>Thank you for choosing Shimmers!</p>
        </div>

        <div class="order-confirmation">
            <div class="confirmation-detail">
                <strong>Order Number:</strong>
                <span>${orderNumber}</span>
            </div>
            <div class="confirmation-detail">
                <strong>Total Amount:</strong>
                <span>₹${total.toFixed(2)}</span>
            </div>
            <div class="confirmation-detail">
                <strong>Status:</strong>
                <span>✅ Payment Successful</span>
            </div>
            <div class="confirmation-detail">
                <strong>Estimated Delivery:</strong>
                <span>45-60 minutes</span>
            </div>
        </div>

        <p style="color: #666; margin-bottom: 30px;">A confirmation email has been sent to your registered email. Your order is being prepared with love! 💕</p>

        <button class="continue-btn" onclick="goHome()">Continue Shopping</button>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About Shimmers</h4>
                    <p>Handcrafted bakery goods made with love and the finest ingredients.</p>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>📞 +1 (555) 123-4567</p>
                    <p>📧 hello@shimmers.com</p>
                </div>
                <div class="footer-section">
                    <h4>Hours</h4>
                    <p>Monday - Sunday: 9 AM - 9 PM</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Shimmers Cake Bakery. All rights reserved. ✨</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
    <script>
        function goHome() {
            window.location.href = 'index.html';
        }
    </script>
</body>
</html>`;

    document.documentElement.innerHTML = html;
    loadCart();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadCart);
