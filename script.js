// Sample game data
const games = [
    {
        id: 1,
        title: "Cyberpunk 2077",
        category: "action",
        description: "An open-world, action-adventure RPG set in the megalopolis of Night City.",
        originalPrice: 59.99,
        discountPrice: 29.99,
        discount: 50,
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Elden Ring",
        category: "rpg",
        description: "A fantasy action-RPG adventure set within a world created by Hidetaka Miyazaki.",
        originalPrice: 59.99,
        discountPrice: 39.99,
        discount: 33,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Football Manager 2023",
        category: "sports",
        description: "The most realistic football management simulation ever created.",
        originalPrice: 49.99,
        discountPrice: 29.99,
        discount: 40,
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Civilization VI",
        category: "strategy",
        description: "Build an empire to stand the test of time in this turn-based strategy game.",
        originalPrice: 59.99,
        discountPrice: 14.99,
        discount: 75,
        image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "DOOM Eternal",
        category: "action",
        description: "Hell's armies have invaded Earth. Become the Slayer in an epic single-player campaign.",
        originalPrice: 39.99,
        discountPrice: 19.99,
        discount: 50,
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "The Witcher 3: Wild Hunt",
        category: "rpg",
        description: "A story-driven open world RPG set in a fantasy universe full of meaningful choices.",
        originalPrice: 39.99,
        discountPrice: 9.99,
        discount: 75,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Total War: Warhammer III",
        category: "strategy",
        description: "Lead your armies to battle in this epic strategy game set in the Warhammer Fantasy world.",
        originalPrice: 59.99,
        discountPrice: 35.99,
        discount: 40,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "FIFA 23",
        category: "sports",
        description: "Experience the pinnacle of football realism with HyperMotion2 Technology.",
        originalPrice: 69.99,
        discountPrice: 34.99,
        discount: 50,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// Cart functionality
let cart = [];
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const gamesContainer = document.getElementById('gamesContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('nav');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderGames('all');
    setupEventListeners();
});

// Render games based on filter
function renderGames(filter) {
    gamesContainer.innerHTML = '';
    
    const filteredGames = filter === 'all' 
        ? games 
        : games.filter(game => game.category === filter);
    
    filteredGames.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.dataset.category = game.category;
        
        gameCard.innerHTML = `
            <div class="game-image" style="background-image: url('${game.image}')"></div>
            <div class="game-content">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-description">${game.description}</p>
                <div class="game-price">
                    <div>
                        <div class="original-price">$${game.originalPrice.toFixed(2)}</div>
                        <div class="discount-price">$${game.discountPrice.toFixed(2)}</div>
                    </div>
                    <div class="discount-badge">-${game.discount}%</div>
                </div>
                <button class="btn add-to-cart" data-id="${game.id}" style="width: 100%; margin-top: 15px;">
                    Add to Cart
                </button>
            </div>
        `;
        
        gamesContainer.appendChild(gameCard);
    });
    
    // Add event listeners to the new "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const gameId = parseInt(this.dataset.id);
            addToCart(gameId);
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render games with selected filter
            renderGames(this.dataset.filter);
        });
    });
    
    // Cart icon click
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
        renderCart();
    });
    
    // Close cart modal
    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', checkout);
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                nav.classList.remove('active');
            }
        });
    });
}

// Add item to cart
function addToCart(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    // Check if item already in cart
    const existingItem = cart.find(item => item.id === gameId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: game.id,
            title: game.title,
            price: game.discountPrice,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`${game.title} added to cart!`);
}

// Remove item from cart
function removeFromCart(gameId) {
    cart = cart.filter(item => item.id !== gameId);
    renderCart();
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
}

// Render cart items
function renderCart() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <div>
                <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const gameId = parseInt(this.dataset.id);
            removeFromCart(gameId);
        });
    });
    
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const gameCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`Thank you for your purchase!\n\nYou bought ${gameCount} game(s) for a total of $${total.toFixed(2)}.\n\nYour games will be delivered to your email shortly.`);
    
    // Clear cart
    cart = [];
    updateCartCount();
    renderCart();
    cartModal.style.display = 'none';
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--accent);
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1000;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        transition: transform 0.3s, opacity 0.3s;
        transform: translateY(100px);
        opacity: 0;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}