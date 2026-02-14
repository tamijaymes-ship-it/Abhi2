// Product Database
const products = [
    {
        id: 1,
        name: "SKULL KING",
        category: "Limited Edition",
        price: { USD: 49.99, EUR: 45.99, GBP: 39.99, INR: 3999, JPY: 7500 },
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
        hoverImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        badge: "HOT",
        rating: 4.8,
        reviews: 124,
        description: "Premium quality cotton t-shirt with unique skull design. Limited stock available.",
        originalPrice: { USD: 79.99, EUR: 73.99, GBP: 62.99, INR: 6299, JPY: 11500 }
    },
    {
        id: 2,
        name: "REBEL FLAME",
        category: "Bestseller",
        price: { USD: 59.99, EUR: 54.99, GBP: 47.99, INR: 4799, JPY: 8900 },
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        hoverImage: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800",
        badge: "SALE",
        rating: 4.9,
        reviews: 256,
        description: "Bold flame pattern that stands out. Perfect for making a statement.",
        originalPrice: { USD: 89.99, EUR: 82.99, GBP: 69.99, INR: 6999, JPY: 12800 }
    },
    {
        id: 3,
        name: "DRAGON FURY",
        category: "Premium",
        price: { USD: 69.99, EUR: 64.99, GBP: 54.99, INR: 5499, JPY: 10200 },
        image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800",
        hoverImage: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=800",
        badge: "NEW",
        rating: 4.7,
        reviews: 89,
        description: "Intricate dragon artwork printed on premium fabric. Limited edition run.",
        originalPrice: { USD: 99.99, EUR: 91.99, GBP: 79.99, INR: 7999, JPY: 14600 }
    },
    {
        id: 4,
        name: "NEON SKULL",
        category: "Limited Edition",
        price: { USD: 79.99, EUR: 73.99, GBP: 62.99, INR: 6299, JPY: 11500 },
        image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=800",
        hoverImage: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
        badge: "EXCLUSIVE",
        rating: 5.0,
        reviews: 67,
        description: "Neon-infused design that glows in the dark. Only 100 pieces available.",
        originalPrice: { USD: 129.99, EUR: 119.99, GBP: 99.99, INR: 9999, JPY: 18200 }
    }
];

// State Management
let currentCurrency = 'USD';
const currencySymbols = { USD: '$', EUR: '€', GBP: '£', INR: '₹', JPY: '¥' };
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Exchange rates
const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.12,
    JPY: 151.23
};

// Loader
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        document.getElementById('loader').style.visibility = 'hidden';
    }, 1000);
});

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    products.forEach(product => {
        const price = product.price[currentCurrency];
        const originalPrice = product.originalPrice[currentCurrency];
        const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-badge">${product.badge} ${discount > 0 ? `-${discount}%` : ''}</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="main-image">
                <img src="${product.hoverImage}" alt="${product.name}" style="display: none;" class="hover-image">
                <div class="product-overlay">
                    <button class="overlay-btn" onclick="quickView(${product.id})"><i class="fas fa-eye"></i></button>
                    <button class="overlay-btn" onclick="addToWishlist(${product.id})"><i class="far fa-heart"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-title">
                    ${product.name}
                    <span class="product-rating">
                        <i class="fas fa-star"></i> ${product.rating}
                    </span>
                </div>
                <div class="product-price">
                    ${currencySymbols[currentCurrency]}${price.toFixed(2)}
                    <span class="original-price">${currencySymbols[currentCurrency]}${originalPrice.toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> ADD TO CART
                    </button>
                    <button class="btn btn-outline" onclick="buyNow(${product.id})">
                        <i class="fas fa-bolt"></i>
                    </button>
                </div>
            </div>
        `;

        // Hover effect for image swap
        const mainImg = card.querySelector('.main-image');
        const hoverImg = card.querySelector('.hover-image');
        
        card.addEventListener('mouseenter', () => {
            mainImg.style.display = 'none';
            hoverImg.style.display = 'block';
        });
        
        card.addEventListener('mouseleave', () => {
            mainImg.style.display = 'block';
            hoverImg.style.display = 'none';
        });

        grid.appendChild(card);
    });
}

// Currency Change Handler
document.querySelectorAll('.currency-option').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.currency-option').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentCurrency = this.dataset.currency;
        renderProducts();
        updateCartDisplay();
        updateAdminStats();
    });
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--gray); margin-bottom: 1rem;"></i>
                <p style="color: var(--gray);">Your cart is empty</p>
                <button class="btn btn-primary" style="margin-top: 1rem;" onclick="toggleCart()">Continue Shopping</button>
            </div>
        `;
        cartTotal.textContent = `${currencySymbols[currentCurrency]}0.00`;
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const price = item.price[currentCurrency] * exchangeRates[currentCurrency];
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">
                        ${currencySymbols[currentCurrency]}${price.toFixed(2)}
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-times"></i>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    cartTotal.textContent = `${currencySymbols[currentCurrency]}${total.toFixed(2)}`;
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Wishlist Functions
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        document.getElementById('wishlistCount').textContent = wishlist.length;
        showNotification(`${product.name} added to wishlist!`, 'success');
    } else {
        showNotification('Item already in wishlist', 'info');
    }
}

// Admin Stats Update
function updateAdminStats() {
    const totalSales = products.reduce((sum, p) => sum + p.price[currentCurrency], 0) * 150;
    document.getElementById('totalSales').textContent = currencySymbols[currentCurrency] + totalSales.toFixed(2);
    document.getElementById('totalOrders').textContent = Math.floor(Math.random() * 1000 + 800);
    document.getElementById('totalCustomers').textContent = Math.floor(Math.random() * 5000 + 4000);
    document.getElementById('totalProducts').textContent = products.length * 32;
}

// Chat Bot Functions
function toggleChat() {
    const chat = document.getElementById('chatBot');
    const btn = document.getElementById('chatToggleBtn');
    chat.classList.toggle('active');
    btn.style.display = chat.classList.contains('active') ? 'none' : 'flex';
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    if (!message) return;

    const messages = document.getElementById('chatMessages');
    
    // Add user message
    messages.innerHTML += `
        <div class="message user">
            ${message}
            <div class="message-time">Just now</div>
        </div>
    `;
    
    // Bot response
    setTimeout(() => {
        let response = "Thanks for your message! I'll help you right away. 🔥";
        let suggestions = '';
        
        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('price') || lowerMsg.includes('cost')) {
            response = `Our products range from ${currencySymbols[currentCurrency]}39.99 to ${currencySymbols[currentCurrency]}129.99. Use the currency selector above to see prices in your country! 💰`;
        } else if (lowerMsg.includes('size')) {
            response = "We offer sizes XS to XXL. All measurements are in our size guide. Check the footer for details! 👕";
        } else if (lowerMsg.includes('shipping')) {
            response = "🚚 Free worldwide shipping on orders over $50! Delivery takes 3-7 business days. Track your order via email.";
        } else if (lowerMsg.includes('discount') || lowerMsg.includes('coupon')) {
            response = "🎉 Use code ABHI10 for 10% off your first order! Limited time offer.";
        } else if (lowerMsg.includes('return')) {
            response = "↩️ 30-day hassle-free returns. Items must be unworn with tags. Start return in your account.";
        } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
            response = "👋 Hey there! Welcome to ABHI STORE. How can I make your shopping experience amazing today?";
        } else if (lowerMsg.includes('payment')) {
            response = "💳 We accept Visa, Mastercard, PayPal, and cryptocurrency. All payments are secure and encrypted.";
        } else if (lowerMsg.includes('track') || lowerMsg.includes('order')) {
            response = "📦 To track your order, please visit 'My Orders' in your account or check the tracking link sent to your email.";
        }
        
        messages.innerHTML += `
            <div class="message bot">
                ${response}
                <div class="message-time">Just now</div>
            </div>
        `;
        
        messages.scrollTop = messages.scrollHeight;
    }, 500);

    input.value = '';
    messages.scrollTop = messages.scrollHeight;
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    const content = document.getElementById('quickViewContent');
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('modalOverlay');
    
    content.innerHTML = `
        <div class="quick-view-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="quick-view-details">
            <h2>${product.name}</h2>
            <div class="product-rating" style="margin-bottom: 1rem;">
                <i class="fas fa-star" style="color: var(--accent);"></i>
                <span>${product.rating} (${product.reviews} reviews)</span>
            </div>
            <div class="quick-view-price">
                ${currencySymbols[currentCurrency]}${product.price[currentCurrency].toFixed(2)}
            </div>
            <p class="quick-view-description">${product.description}</p>
            <div class="quick-view-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> ADD TO CART
                </button>
                <button class="btn btn-outline" onclick="buyNow(${product.id})">
                    <i class="fas fa-bolt"></i> BUY NOW
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('active');
    document.getElementById('modalOverlay').classList.remove('active');
}

// Utility Functions
function toggleCart() {
    document.getElementById('cartModal').classList.toggle('active');
}

function toggleWishlist() {
    showNotification('Wishlist feature coming soon!', 'info');
}

function toggleSearch() {
    showNotification('Search feature coming soon!', 'info');
}

function toggleUserMenu() {
    showNotification('User account feature coming soon!', 'info');
}

function buyNow(productId) {
    addToCart(productId);
    toggleCart();
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price[currentCurrency] * item.quantity), 0);
    showNotification(`🛒 Redirecting to checkout - Total: ${currencySymbols[currentCurrency]}${total.toFixed(2)}`, 'success');
    // In real implementation, redirect to checkout
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function accessAdmin() {
    showNotification('🔐 Admin Dashboard - Enter credentials to access', 'info');
}

function copyAddress() {
    const address = '0x7d4f3b2a1c9e8f5a6b3d2c1e5f8a7b4d2c9e1f3a';
    navigator.clipboard.writeText(address);
    showNotification('Contract address copied!', 'success');
}

function playVideo() {
    showNotification('🎥 Lookbook video coming soon!', 'info');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? 'var(--secondary)' : type === 'error' ? '#ef4444' : 'var(--primary)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: var(--shadow-glow);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    let icon = '';
    if (type === 'success') icon = '✅';
    else if (type === 'error') icon = '❌';
    else icon = 'ℹ️';
    
    notification.innerHTML = `${icon} ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize
renderProducts();
updateCartDisplay();
updateAdminStats();
document.getElementById('wishlistCount').textContent = wishlist.length;
document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

// Auto-rotate admin stats
setInterval(updateAdminStats, 30000);

// Handle escape key for modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeQuickView();
        if (document.getElementById('cartModal').classList.contains('active')) {
            toggleCart();
        }
        if (document.getElementById('chatBot').classList.contains('active')) {
            toggleChat();
        }
    }
});

// Click outside to close modals
document.addEventListener('click', function(e) {
    const cart = document.getElementById('cartModal');
    const cartBtn = document.querySelector('.action-btn .fa-shopping-bag').parentElement;
    
    if (!cart.contains(e.target) && !cartBtn.contains(e.target) && cart.classList.contains('active')) {
        toggleCart();
    }
});