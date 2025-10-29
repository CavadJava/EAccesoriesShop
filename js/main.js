// Sample Products Data
const products = [
    {
        id: 1,
        title: "Tesla Model 3 Floor Mats",
        price: 129.99,
        oldPrice: 159.99,
        image: "https://via.placeholder.com/400x400/667eea/ffffff?text=Floor+Mats",
        badge: "Sale",
        rating: 4.5,
        reviews: 128,
        category: "tesla"
    },
    {
        id: 2,
        title: "Model Y Center Console Organizer",
        price: 49.99,
        oldPrice: null,
        image: "https://via.placeholder.com/400x400/764ba2/ffffff?text=Console+Organizer",
        badge: "New",
        rating: 5,
        reviews: 89,
        category: "tesla"
    },
    {
        id: 3,
        title: "Tesla Screen Protector",
        price: 39.99,
        oldPrice: 49.99,
        image: "https://via.placeholder.com/400x400/f093fb/ffffff?text=Screen+Protector",
        badge: "Sale",
        rating: 4.8,
        reviews: 256,
        category: "tesla"
    },
    {
        id: 4,
        title: "Model S Door Handle Covers",
        price: 79.99,
        oldPrice: null,
        image: "https://via.placeholder.com/400x400/f5576c/ffffff?text=Door+Handles",
        badge: "Hot",
        rating: 4.6,
        reviews: 94,
        category: "tesla"
    },
    {
        id: 5,
        title: "Toyota RAV4 Cargo Liner",
        price: 89.99,
        oldPrice: 109.99,
        image: "https://via.placeholder.com/400x400/4facfe/ffffff?text=Cargo+Liner",
        badge: "Sale",
        rating: 4.7,
        reviews: 167,
        category: "toyota"
    },
    {
        id: 6,
        title: "Camry LED Interior Lights",
        price: 59.99,
        oldPrice: null,
        image: "https://via.placeholder.com/400x400/00f2fe/ffffff?text=LED+Lights",
        badge: "New",
        rating: 4.9,
        reviews: 203,
        category: "toyota"
    },
    {
        id: 7,
        title: "Rivian R1T Bed Cover",
        price: 299.99,
        oldPrice: 349.99,
        image: "https://via.placeholder.com/400x400/43e97b/ffffff?text=Bed+Cover",
        badge: "Sale",
        rating: 4.8,
        reviews: 76,
        category: "rivian"
    },
    {
        id: 8,
        title: "R1S Roof Rack System",
        price: 449.99,
        oldPrice: null,
        image: "https://via.placeholder.com/400x400/38f9d7/ffffff?text=Roof+Rack",
        badge: "Hot",
        rating: 4.9,
        reviews: 54,
        category: "rivian"
    }
];

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Render products
function renderProducts(productsToRender = products) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    productGrid.innerHTML = productsToRender.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-rating">
                        <span class="stars">${generateStars(product.rating)}</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        $${product.price.toFixed(2)}
                        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            addToCart(productId);
        });
    });
}

// Shopping Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show success message
    showNotification('Product added to cart!');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Vehicle Selection Popup
const floatingBtn = document.getElementById('floating-btn');
const vehiclePopup = document.getElementById('vehiclePopup');
const closePopup = document.getElementById('closePopup');
const cancelBtn = document.getElementById('cancelBtn');
const confirmBtn = document.getElementById('confirmBtn');
const popupItems = document.querySelectorAll('.popup-item');

let selectedVehicle = localStorage.getItem('selectedVehicle') || '';

// Initialize selected vehicle
if (selectedVehicle) {
    popupItems.forEach(item => {
        if (item.getAttribute('data-vehicle') === selectedVehicle) {
            item.classList.add('selected');
        }
    });
}

// Open popup
if (floatingBtn) {
    floatingBtn.addEventListener('click', () => {
        vehiclePopup.classList.add('active');
    });
}

// Close popup
function closeVehiclePopup() {
    vehiclePopup.classList.remove('active');
}

if (closePopup) {
    closePopup.addEventListener('click', closeVehiclePopup);
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
        // Clear selection
        popupItems.forEach(item => item.classList.remove('selected'));
        selectedVehicle = '';
        localStorage.removeItem('selectedVehicle');
    });
}

// Select vehicle
popupItems.forEach(item => {
    item.addEventListener('click', function() {
        popupItems.forEach(i => i.classList.remove('selected'));
        this.classList.add('selected');
        selectedVehicle = this.getAttribute('data-vehicle');
    });
});

// Confirm selection
if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
        if (selectedVehicle) {
            localStorage.setItem('selectedVehicle', selectedVehicle);
            showNotification(`${selectedVehicle} selected!`);
            closeVehiclePopup();
            
            // Filter products based on selection
            const filteredProducts = products.filter(p => 
                p.category === selectedVehicle.toLowerCase()
            );
            
            if (filteredProducts.length > 0) {
                renderProducts(filteredProducts);
            }
        } else {
            showNotification('Please select a vehicle');
        }
    });
}

// Close popup when clicking outside
vehiclePopup.addEventListener('click', (e) => {
    if (e.target === vehiclePopup) {
        closeVehiclePopup();
    }
});

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        if (email) {
            showNotification('Thank you for subscribing!');
            newsletterForm.reset();
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
    
    // Auto-play carousel
    const carousel = document.querySelector('#heroCarousel');
    if (carousel) {
        new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true
        });
    }
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

