// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "سماعات لاسلكية",
        price: 199,
        originalPrice: 299,
        category: "electronics",
        image: "🎧",
        rating: 4.5,
        features: ["بلوتوث 5.0", "بطارية 20 ساعة", "مقاومة للماء"]
    },
    {
        id: 2,
        name: "ساعة ذكية",
        price: 349,
        originalPrice: 499,
        category: "electronics",
        image: "⌚",
        rating: 4.8,
        features: ["تتبع اللياقة", "مقاومة للماء", "شاشة AMOLED"]
    },
    {
        id: 3,
        name: "قلم رقمي",
        price: 89,
        originalPrice: 129,
        category: "electronics",
        image: "✏️",
        rating: 4.2,
        features: ["ضغط حساس", "شحن سريع", "متوافق مع جميع الأجهزة"]
    },
    {
        id: 4,
        name: "حقيبة ظهر",
        price: 79,
        originalPrice: 99,
        category: "fashion",
        image: "🎒",
        rating: 4.3,
        features: ["مقاومة للماء", "جيب لابتوب", "مريحة للظهر"]
    },
    {
        id: 5,
        name: "نظارة شمسية",
        price: 59,
        originalPrice: 79,
        category: "fashion",
        image: "🕶️",
        rating: 4.1,
        features: ["حماية UV", "إطار خفيف", "تصميم عصري"]
    },
    {
        id: 6,
        name: "سجاد تركي",
        price: 299,
        originalPrice: 399,
        category: "home",
        image: "🧵",
        rating: 4.6,
        features: ["خامة قطن", "متين", "سهل التنظيف"]
    },
    {
        id: 7,
        name: "مصباح ذكي",
        price: 129,
        originalPrice: 179,
        category: "home",
        image: "💡",
        rating: 4.4,
        features: ["تحكم بالجوال", "ألوان متعددة", "توفير طاقة"]
    },
    {
        id: 8,
        name: "طقم أدوات مطبخ",
        price: 159,
        originalPrice: 199,
        category: "home",
        image: "🔪",
        rating: 4.7,
        features: ["ستانلس ستيل", "ضمان مدى الحياة", "متعدد الاستخدامات"]
    }
];

// سلة التسوق
let cart = [];
let currentFilter = 'all';

// عرض المنتجات
function displayProducts(filter = 'all') {
    const productsGrid = document.getElementById('products-grid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            ${product.originalPrice > product.price ? 
                `<div class="discount-badge">
                    خصم ${Math.round((1 - product.price/product.originalPrice) * 100)}%
                </div>` : ''
            }
            <div class="product-image">
                ${product.image}
            </div>
            <h3>${product.name}</h3>
            <div class="product-rating">
                ${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}
            </div>
            <div class="product-price">
                ${product.price} ريال
                ${product.originalPrice > product.price ? 
                    `<span class="original-price">${product.originalPrice} ريال</span>` : ''
                }
            </div>
            <div class="product-features">
                ${product.features.map(feature => `<span>✓ ${feature}</span>`).join('')}
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                🛒 أضف إلى السلة
            </button>
        </div>
    `).join('');
}

// إضافة إلى السلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`تم إضافة ${product.name} إلى السلة!`);
}

// تحديث السلة
function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    const finalPrice = document.getElementById('final-price');
    const discountAmount = document.getElementById('discount-amount');
    
    // تحديث العدد
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // تحديث العناصر
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                ${item.image}
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.price} ريال × ${item.quantity}</p>
                <p>المجموع: ${item.price * item.quantity} ريال</p>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                🗑️
            </button>
        </div>
    `).join('');
    
    // حساب المجموع
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = total > 500 ? total * 0.1 : 0; // خصم 10% للمشتريات فوق 500 ريال
    const final = total - discount;
    
    totalPrice.textContent = `${total} ريال`;
    discountAmount.textContent = `${discount} ريال`;
    finalPrice.textContent = `${final} ريال`;
}

// إزالة من السلة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// فتح/إغلاق السلة
function toggleCart() {
    const cart = document.getElementById('smart-cart');
    cart.classList.toggle('active');
}

function closeCart() {
    const cart = document.getElementById('smart-cart');
    cart.classList.remove('active');
}

// التمرير إلى المنتجات
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// البحث عن المنتجات
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        
        const productsGrid = document.getElementById('products-grid');
        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card">
                <div class="product-image">${product.image}</div>
                <h3>${product.name}</h3>
                <div class="product-price">${product.price} ريال</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    🛒 أضف إلى السلة
                </button>
            </div>
        `).join('');
    });
}

// تصفية المنتجات
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة النشاط للزر المختار
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;
            displayProducts(filter);
        });
    });
}

// الإشعارات
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    setupSearch();
    setupFilters();
    
    // إضافة أنيميشن للصفحة
    const elements = document.querySelectorAll('.product-card, .feature-card');
    elements.forEach((element, index) => {
        element.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s both`;
    });
});

// أنيميشن للإشعارات
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .product-features {
        margin: 1rem 0;
        text-align: right;
    }
    
    .product-features span {
        display: block;
        font-size: 0.9rem;
        color: #666;
        margin: 0.2rem 0;
    }
    
    .product-rating {
        margin: 0.5rem 0;
        color: #ffc107;
    }
`;
document.head.appendChild(style);
