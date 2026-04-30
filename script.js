const productsData = {
    // --- Electronics ---
    'sonic-pro-headphones': {
        name: 'Sonic Pro Headphones',
        price: 12499,
        category: 'electronics',
        image: 'assets/headphones.png',
        description: 'Experience studio-grade sound with the Sonic Pro. Featuring advanced active noise cancellation and a lightweight, ergonomic design for all-day comfort.',
        reviews: [
            { user: 'Rohan Dev', rating: 5, comment: 'Crystal clear sound and the bass is just perfect!' }
        ]
    },
    'crono-s-smartwatch': {
        name: 'Crono S Smartwatch',
        price: 8999,
        category: 'electronics',
        image: 'assets/watch.png',
        description: 'Stay connected and track your fitness with precision. Featuring an AMOLED display and 24/7 heart rate monitoring.',
        reviews: [
            { user: 'John Doe', rating: 5, comment: 'The display is beautiful. Very premium feel.' }
        ]
    },
    'quantum-laptop': {
        name: 'Quantum X Ultra Laptop',
        price: 154999,
        category: 'electronics',
        image: 'assets/laptop.png',
        description: 'Professional-grade performance in a sleek magnesium-alloy body. Features a stunning 4K OLED display and the latest silicon.',
        reviews: [
            { user: 'Alex Tech', rating: 5, comment: 'The fastest laptop I have ever used. Build quality is 10/10.' }
        ]
    },
    'nebula-phone': {
        name: 'Nebula Fold V2',
        price: 129000,
        category: 'electronics',
        image: 'assets/phone.png',
        description: 'The future of mobile technology. A seamless foldable OLED screen meets high-performance hardware.',
        reviews: [
            { user: 'Sarah G.', rating: 5, comment: 'The fold is practically invisible. Truly futuristic.' }
        ]
    },
    'ps5': {
        name: 'PlayStation 5',
        price: 44990,
        category: 'electronics',
        image: 'assets/ps5.png',
        description: 'Next-gen gaming is here. Ultra-high speed SSD, haptic feedback, and breathtaking 4K graphics.',
        reviews: [
            { user: 'GamerX', rating: 5, comment: 'The dualsense controller is a game changer!' }
        ]
    },
    'lumina-projector': {
        name: 'Lumina 4K Projector',
        price: 58000,
        category: 'electronics',
        image: 'assets/projector.png',
        description: 'Transform your living room into a cinematic paradise with 3000 lumens of brightness.',
        reviews: [
            { user: 'MovieBuff', rating: 5, comment: 'Amazing black levels and sharpness.' }
        ]
    },

    // --- Clothing ---
    'stealth-parka': {
        name: 'Midnight Stealth Parka',
        price: 14500,
        category: 'clothing',
        image: 'assets/parka.png',
        description: 'Weatherproof high-tech fabric with a minimalist aesthetic. Perfect for the urban explorer.',
        reviews: [
            { user: 'UrbanVibe', rating: 5, comment: 'Extremely warm and looks incredibly sharp.' }
        ]
    },
    'mono-sneakers': {
        name: 'Infinity Mono Sneakers',
        price: 12000,
        category: 'clothing',
        image: 'assets/sneakers.png',
        description: 'Aerodynamic design with premium materials. Provides unparalleled comfort and a futuristic look.',
        reviews: [
            { user: 'SoleMate', rating: 4, comment: 'Very comfortable and get compliments everywhere.' }
        ]
    },
    'titan-eyewear': {
        name: 'Titanium Alloy Eyewear',
        price: 8500,
        category: 'clothing',
        image: 'assets/eyewear.png',
        description: 'Ultra-lightweight titanium frames with reflective silver lenses. A luxury accessory for the modern age.',
        reviews: [
            { user: 'StyleIcon', rating: 5, comment: 'Barely feel them on my face. Quality is superior.' }
        ]
    },
    'urban-nomad-backpack': {
        name: 'Urban Nomad Backpack',
        price: 4250,
        category: 'clothing',
        image: 'assets/backpack.png',
        description: 'Weatherproof materials and a 15-inch laptop sleeve make this the ultimate commuting companion.',
        reviews: [
            { user: 'Sita Ram', rating: 4, comment: 'Fits everything I need for work. Very sturdy.' }
        ]
    },

    // --- Decorations ---
    'levitating-planter': {
        name: 'Levitating Orb Planter',
        price: 6800,
        category: 'decorations',
        image: 'assets/planter.png',
        description: 'Defy gravity with this floating succulent planter. A mesmerizing centerpiece for any modern home.',
        reviews: [
            { user: 'ZenSpace', rating: 5, comment: 'Everyone who visits is fascinated by it!' }
        ]
    },
    'kinetic-sculpture': {
        name: 'Kinetic Wall Sculpture',
        price: 32000,
        category: 'decorations',
        image: 'assets/sculpture.png',
        description: 'Abstract geometric art that moves with the breeze. Crafted from brushed metal and tempered glass.',
        reviews: [
            { user: 'ArtLover', rating: 5, comment: 'A stunning addition to my living room. Truly unique.' }
        ]
    },
    'aurora-diffuser': {
        name: 'Aurora Ambient Diffuser',
        price: 4500,
        category: 'decorations',
        image: 'assets/diffuser.png',
        description: 'Transform your space with scent and light. Features a glass finish and soft glowing LED patterns.',
        reviews: [
            { user: 'OasisHome', rating: 5, comment: 'The lighting effects are so calming.' }
        ]
    },
    'marble-organizer': {
        name: 'Zenith Marble Organizer',
        price: 3200,
        category: 'decorations',
        image: 'assets/organizer.png',
        description: 'Crafted from solid white marble with brass accents. Organizes your desk with timeless elegance.',
        reviews: [
            { user: 'OfficePro', rating: 5, comment: 'Heavy, premium, and keeps my desk perfectly clean.' }
        ]
    },
    'halo-desk-lamp': {
        name: 'Halo Desk Lamp',
        price: 2799,
        category: 'decorations',
        image: 'assets/lamp.png',
        description: 'Minimalist lighting for your workspace with touch-controlled brightness and temperature.',
        reviews: [
            { user: 'Peter P.', rating: 5, comment: 'Looks amazing on my desk. Love the warm light.' }
        ]
    },
    'zenith-chair': {
        name: 'Zenith Pro Gaming Chair',
        price: 18500,
        category: 'decorations',
        image: 'assets/gaming_chair.png',
        description: 'Ergonomic excellence with memory foam supports, designed for the ultimate comfort during long sessions.',
        reviews: [
            { user: 'GamerJoe', rating: 5, comment: 'My back feels so much better now.' }
        ]
    },
    // --- Anime Collection (JHK & Naruto) ---
    'gojo-statue': {
        name: 'Satoru Gojo: Infinite Void 1/7 Statue',
        price: 24999,
        category: 'anime',
        image: 'assets/gojo_statue.png',
        description: 'A premium 1/7 scale masterpiece of the strongest sorcerer. Features intricate Infinite Void domain effects and a dynamic floating pose.',
        reviews: [
            { user: 'SatoruFan', rating: 5, comment: 'The level of detail on the eyes and the domain effects is insane!' }
        ]
    },
    'sukuna-finger': {
        name: 'Ryomen Sukuna: Cursed Finger Collector Item',
        price: 12500,
        category: 'anime',
        image: 'assets/sukuna_finger.png',
        description: 'An authentic collector replica of the cursed finger, displayed in a museum-grade glass and wood presentation case.',
        reviews: [
            { user: 'CurseUser', rating: 4, comment: 'A bit creepy but the packaging is top-tier luxury.' }
        ]
    },
    'jjk-parka': {
        name: 'Jujutsu Tech: Special Grade Stealth Parka',
        price: 16200,
        category: 'anime',
        image: 'assets/jjk_parka.png',
        description: 'High-performance techwear inspired by the Jujutsu High uniform. Features waterproof fabric and subtle embroidered symbols.',
        reviews: [
            { user: 'TechwearMax', rating: 5, comment: 'Best anime-inspired clothing I own. Subtle and stylish.' }
        ]
    },
    'megumi-lamp': {
        name: 'Megumi: Divine Dogs Acrylic Ambient Lamp',
        price: 5800,
        category: 'anime',
        image: 'assets/megumi_lamp.png',
        description: 'Minimalist ambient lighting featuring the shadow silhouettes of the Divine Dogs. Perfect for a modern tech setup.',
        reviews: [
            { user: 'ShadowSorcerer', rating: 5, comment: 'The blue glow is so soothing. Looks great on my desk.' }
        ]
    },
    'naruto-statue': {
        name: 'Naruto: Six Paths Sage Mode Statue',
        price: 28500,
        category: 'anime',
        image: 'assets/naruto_statue.png',
        description: 'Premium collectible featuring Naruto in his Six Paths Sage Mode. Dynamic chakra orbs and glowing detailing make this a centerpiece for any shelf.',
        reviews: [
            { user: 'HokageLife', rating: 5, comment: 'The glowing eyes are stunning. Best Naruto statue I own.' }
        ]
    },
    'uchiha-jacket': {
        name: 'Uchiha: Eternal Mangekyou Bomber',
        price: 18999,
        category: 'anime',
        image: 'assets/uchiha_jacket.png',
        description: 'Designer bomber jacket in deep black and crimson. Features the Uchiha clan symbol in high-density embroidery.',
        reviews: [
            { user: 'SasukeU', rating: 5, comment: 'Incredible quality. Fits perfectly and looks very subtle.' }
        ]
    },
    'leaf-neon': {
        name: 'Hidden Leaf: Minimalist LED Sign',
        price: 7400,
        category: 'anime',
        image: 'assets/leaf_neon.png',
        description: 'Handcrafted LED neon sign of the Konoha symbol. Adds a modern ambient glow to your gaming or living space.',
        reviews: [
            { user: 'NinjaWay', rating: 5, comment: 'The orange glow is exactly what my room needed.' }
        ]
    },
    'minato-kunai': {
        name: 'Minato: Flying Raijin Kunai (Titanium)',
        price: 9200,
        category: 'anime',
        image: 'assets/minato_kunai.png',
        description: 'A museum-grade replica of the Fourth Hokage Raijin Kunai. Precision-crafted from brushed titanium alloy with gold-engraved seals.',
        reviews: [
            { user: 'YellowFlash', rating: 5, comment: 'The weight is perfect. Feels like a real piece of history.' }
        ]
    }
};;

let cart = JSON.parse(localStorage.getItem('luxe_cart')) || { items: [], total: 0 };

// Migrating old cart data to new quantity-aware format
if (cart.items && Array.isArray(cart.items)) {
    cart.items = cart.items.map(item => ({
        ...item,
        quantity: item.quantity || 1
    }));
}

// Migrating old cart data to new quantity-aware format
if (cart.items && Array.isArray(cart.items)) {
    cart.items = cart.items.map(item => ({
        ...item,
        quantity: item.quantity || 1
    }));
}

// --- Wishlist Logic ---
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];

function saveWishlist() {
    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(id, btnElement = null) {
    const product = productsData[id];
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === id);
    let message = "";

    if (index > -1) {
        wishlist.splice(index, 1);
        message = `Removed ${product.name} from wishlist`;
        if (btnElement) btnElement.classList.remove('active');
    } else {
        wishlist.push({ id, ...product });
        message = `✨ ${product.name} added to wishlist!`;
        if (btnElement) {
            btnElement.classList.add('active');
            btnElement.classList.add('animating');
            setTimeout(() => btnElement.classList.remove('animating'), 400);
        }
    }

    saveWishlist();
    showToast(message);
    if (document.getElementById('wishlist-drawer').classList.contains('active')) {
        renderWishlist();
    }
}

function toggleWishlistDrawer(forceOpen = false) {
    const wishlistDrawer = document.getElementById('wishlist-drawer');
    const cartDrawer = document.getElementById('cart-drawer');
    
    if (cartDrawer.classList.contains('active')) cartDrawer.classList.remove('active');

    if (forceOpen) {
        wishlistDrawer.classList.add('active');
    } else {
        wishlistDrawer.classList.toggle('active');
    }

    if (wishlistDrawer.classList.contains('active')) {
        renderWishlist();
    }
}

function renderWishlist() {
    const itemsList = document.getElementById('wishlist-items-list');
    if (!itemsList) return;

    if (wishlist.length === 0) {
        itemsList.innerHTML = `
            <div style="text-align:center; padding: 3rem 1rem; opacity: 0.6;">
                <i class="ph ph-heart-break" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>Your wishlist is empty.</p>
                <p style="font-size: 0.8rem;">Save items you love for later!</p>
            </div>
        `;
        return;
    }

    itemsList.innerHTML = wishlist.map((item, index) => `
        <div class="cart-item" style="margin-bottom: 1.5rem; border:0; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 16px; display: flex; align-items: center; gap: 1rem; border: 1px solid var(--glass-border);">
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 12px;">
            <div style="flex-grow: 1;">
                <h4 style="font-size: 0.9rem; margin-bottom: 0.3rem;">${item.name}</h4>
                <p style="color: var(--accent); font-weight: 700; font-size: 0.95rem; margin-bottom: 0.5rem;">₹${item.price.toLocaleString('en-IN')}</p>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="wishlist-item-btn" onclick="moveWishlistToCart(${index})">Move to Cart</button>
                    <button onclick="toggleWishlist('${item.id}')" style="background:none; border:none; color: #ef4444; cursor:pointer; font-size: 1.1rem; margin-left: auto;">
                        <i class="ph ph-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function moveWishlistToCart(index) {
    const item = wishlist[index];
    if (!item) return;

    addToCart(item.name, item.price, item.image);
    wishlist.splice(index, 1);
    saveWishlist();
    renderWishlist();
    toggleWishlistDrawer(false);
    toggleCart(true);
}
// --- End Wishlist Logic ---

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('luxe_theme', newTheme);
    
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        icon.className = newTheme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
    }
}

// Load saved theme
const savedTheme = localStorage.getItem('luxe_theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

function saveCart() {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function addToCart(name, price, image, quantity = 1) {
    // Check if item already in cart
    const existingIndex = cart.items.findIndex(item => item.name === name);
    
    if (existingIndex > -1) {
        cart.items[existingIndex].quantity += quantity;
    } else {
        cart.items.push({ name, price, image, quantity });
    }
    
    recalculateTotal();
    saveCart();
    updateCartUI();
    showToast(`✨ ${quantity}x ${name} added to cart!`);
    toggleCart(true);
}

function recalculateTotal() {
    cart.total = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function changeCartQuantity(index, delta) {
    const item = cart.items[index];
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart.items.splice(index, 1);
    }
    
    recalculateTotal();
    saveCart();
    updateCartUI();
    renderCart();
}

function toggleCart(forceOpen = false) {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    if (forceOpen) {
        drawer.classList.add('active');
    } else {
        drawer.classList.toggle('active');
    }
    if (drawer.classList.contains('active')) {
        renderCart();
    }
}

function renderCart() {
    const itemsList = document.getElementById('cart-items-list');
    const drawerTotal = document.getElementById('drawer-total');
    
    if (!itemsList || !drawerTotal) return;

    if (cart.items.length === 0) {
        itemsList.innerHTML = '<div style="text-align:center; padding: 2rem; opacity: 0.6;">Your cart is empty.</div>';
        drawerTotal.textContent = '₹0';
        return;
    }

    itemsList.innerHTML = cart.items.map((item, index) => `
        <div class="cart-item" style="margin-bottom: 1.5rem; border:0; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 16px; display: flex; align-items: center; gap: 1rem; border: 1px solid var(--glass-border); position: relative;">
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 12px;">
            <div style="flex-grow: 1;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h4 style="font-size: 0.9rem; margin-bottom: 0.3rem; padding-right: 20px;">${item.name}</h4>
                    <button onclick="removeFromCart(${index})" style="background:none; border:none; color: #ef4444; cursor:pointer; font-size: 1.1rem; position: absolute; top: 1rem; right: 1rem; opacity: 0.6; transition: opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.6'">
                        <i class="ph ph-trash"></i>
                    </button>
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <p style="color: var(--accent); font-weight: 700; font-size: 0.95rem;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    <div style="display: flex; align-items: center; gap: 0.8rem; background: rgba(255,255,255,0.05); padding: 4px 8px; border-radius: 20px;">
                        <button onclick="changeCartQuantity(${index}, -1)" style="background:none; border:none; color: var(--text-main); cursor:pointer; font-size: 1.1rem; width: 24px;">-</button>
                        <span style="font-weight: 600; font-size: 0.85rem; min-width: 15px; text-align: center;">${item.quantity}</span>
                        <button onclick="changeCartQuantity(${index}, 1)" style="background:none; border:none; color: var(--text-main); cursor:pointer; font-size: 1.1rem; width: 24px;">+</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    drawerTotal.textContent = `₹${cart.total.toLocaleString('en-IN')}`;
}

function removeFromCart(index) {
    cart.items.splice(index, 1);
    recalculateTotal();
    saveCart();
    updateCartUI();
    renderCart();
}

function updateCartUI() {
    const cartTotalElement = document.getElementById('cart-total');
    if (cartTotalElement) {
        cartTotalElement.textContent = cart.total.toLocaleString('en-IN');
    }
}

// category filtering logic
function filterProducts(category) {
    const cards = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update active button status
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(`'${category}'`)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Filter cards with a simple fade effect
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            setTimeout(() => {
                card.classList.remove('hidden');
            }, 10);
        } else {
            card.classList.add('hidden');
            setTimeout(() => {
                if (card.classList.contains('hidden')) {
                    card.style.display = 'none';
                }
            }, 400);
        }
    });
}

// Modal Logic
let currentModalQty = 1;

function updateModalQty(delta) {
    currentModalQty = Math.max(1, currentModalQty + delta);
    document.getElementById('modal-qty-value').textContent = currentModalQty;
}

function openProductModal(id) {
    const product = productsData[id];
    if (!product) return;

    currentModalQty = 1; // Reset qty on open
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <div class="modal-image-container">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 20px;">
        </div>
        <div class="modal-info">
            <span class="category-tag">Premium Collection</span>
            <h2 style="font-size: 2.5rem; margin: 1rem 0;">${product.name}</h2>
            <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 2rem;">${product.description}</p>
            <div style="font-size: 2rem; font-weight: 800; margin-bottom: 2.5rem;">₹${product.price.toLocaleString('en-IN')}</div>
            
            <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem;">
                <div style="display: flex; align-items: center; gap: 1.2rem; background: rgba(0,0,0,0.05); padding: 0.8rem 1.5rem; border-radius: 30px; border: 1px solid var(--glass-border);">
                    <button onclick="updateModalQty(-1)" style="background:none; border:none; color: var(--text-main); cursor:pointer; font-size: 1.5rem; font-weight: 300;">-</button>
                    <span id="modal-qty-value" style="font-size: 1.3rem; font-weight: 700; min-width: 30px; text-align: center;">1</span>
                    <button onclick="updateModalQty(1)" style="background:none; border:none; color: var(--text-main); cursor:pointer; font-size: 1.5rem; font-weight: 300;">+</button>
                </div>
                <button class="btn-primary" onclick="addToCart('${product.name}', ${product.price}, '${product.image}', currentModalQty)" style="flex-grow: 1; padding: 1.2rem;">Add to Cart</button>
                <button class="wishlist-btn ${wishlist.some(w => w.id === id) ? 'active' : ''}" onclick="toggleWishlist('${id}', this)" style="position: static; width: 55px; height: 55px; font-size: 1.5rem; border-radius: 16px;">
                    <i class="ph-bold ph-heart"></i>
                </button>
            </div>
            
            <div style="margin-top: 3rem;">
                <h4 style="margin-bottom: 1.5rem; font-size: 1.2rem;">Customer Reviews</h4>
                ${product.reviews.map(r => `
                    <div style="padding: 1.5rem 0; border-bottom: 1px solid var(--glass-border);">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <strong>${r.user}</strong>
                            <span style="color: var(--accent); font-weight: 700;">★ ${r.rating}</span>
                        </div>
                        <p style="font-size: 1rem; opacity: 0.8; line-height: 1.5;">${r.comment}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scroll
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// --- Checkout Logic ---
function openCheckout() {
    if (cart.items.length === 0) {
        showToast('🛒 Your cart is empty!');
        return;
    }

    const modal = document.getElementById('checkout-modal');
    const summary = document.getElementById('checkout-summary');
    const formView = document.getElementById('checkout-form-view');
    const successView = document.getElementById('order-success-view');

    // Reset views
    formView.style.display = 'block';
    successView.style.display = 'none';

    // Populate summary
    summary.innerHTML = `
        <h4 style="margin-bottom: 1rem; font-weight: 700;">Order Summary</h4>
        <div style="max-height: 200px; overflow-y: auto; margin-bottom: 1.5rem;">
            ${cart.items.map(item => `
                <div class="checkout-row">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
            `).join('')}
        </div>
        <div class="checkout-row" style="border-top: 1px solid var(--glass-border); padding-top: 1rem; font-weight: 800; font-size: 1.2rem;">
            <span>Grand Total</span>
            <span style="color: var(--accent);">₹${cart.total.toLocaleString('en-IN')}</span>
        </div>
    `;

    toggleCart(false); // Close cart drawer
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function processOrder(event) {
    event.preventDefault();
    const btn = document.getElementById('place-order-btn');
    const formView = document.getElementById('checkout-form-view');
    const successView = document.getElementById('order-success-view');

    // Extracting form data
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const address = formData.get('address');

    // 🛍️ Construct WhatsApp Message
    let message = `🌟 *New Order from LUXE* 🌟\n`;
    message += `-------------------------\n`;
    message += `👤 *Name:* ${name}\n`;
    message += `📞 *Phone:* ${phone}\n`;
    message += `📍 *Address:* ${address}\n\n`;
    message += `🛍️ *Items:*\n`;
    
    cart.items.forEach(item => {
        message += `- ${item.name} x ${item.quantity} (₹${(item.price * item.quantity).toLocaleString('en-IN')})\n`;
    });

    message += `\n💰 *Grand Total: ₹${cart.total.toLocaleString('en-IN')}*\n`;
    message += `-------------------------\n`;
    message += `Thank you for shopping with LUXE!`;

    // Encode for URL
    const encodedMessage = encodeURIComponent(message);
    const waNumber = "911234567890"; // WhatsApp number from contact section
    const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;

    // Show loading state
    btn.classList.add('loading');
    btn.disabled = true;

    // Simulate payment processing (2 seconds)
    setTimeout(() => {
        // Open WhatsApp in new tab
        window.open(waUrl, '_blank');

        // Clear Cart
        cart = { items: [], total: 0 };
        saveCart();
        updateCartUI();

        // Show Success
        formView.style.display = 'none';
        successView.style.display = 'block';
        
        showToast('✅ Order details sent to WhatsApp!');
    }, 2000);
}
// --- End Checkout Logic ---

function handleContact(event) {
    event.preventDefault();
    showToast('🚀 Message sent successfully!');
    event.target.reset();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #0f172a;
        color: white;
        padding: 1.1rem 2.2rem;
        border-radius: 16px;
        box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
        z-index: 5000;
        animation: slideUp 0.4s cubic-bezier(0.23, 1, 0.32, 1);
        border: 1px solid rgba(255,255,255,0.1);
        backdrop-filter: blur(15px);
        font-weight: 600;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.5s ease-out';
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// Scroll Reveal Logic
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

function initBackgroundAnimations() {
    const wrapper = document.getElementById('bg-wrapper');
    if (!wrapper) return;

    const productImages = [
        'assets/headphones.png', 'assets/watch.png', 'assets/backpack.png', 
        'assets/lamp.png', 'assets/ps5.png', 'assets/xbox_series_x.png',
        'assets/keyboard.png', 'assets/monitor.png', 'assets/rtx1080.png'
    ];

    for (let i = 0; i < 15; i++) {
        const item = document.createElement('img');
        item.className = 'bg-item';
        item.src = productImages[Math.floor(Math.random() * productImages.length)];
        
        const size = Math.random() * 80 + 60;
        const top = Math.random() * 50 - 10;
        const left = Math.random() * 50 + 60;
        const speed = Math.random() * 20 + 15; 
        const delay = Math.random() * 20;
        const blur = Math.random() * 8 + 2;

        item.style.width = `${size}px`;
        item.style.setProperty('--top', `${top}%`);
        item.style.setProperty('--left', `${left}%`);
        item.style.setProperty('--speed', `${speed}s`);
        item.style.animationDelay = `-${delay}s`;
        item.style.filter = `blur(${blur}px) brightness(0.9)`; 
        wrapper.appendChild(item);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    initBackgroundAnimations();
    initSearch();
    updateCartUI();
    
    // Initialize Luxer
    const robot = document.querySelector('.luxer-robot');
    if (robot) {
        robot.classList.add('is-happy');
        initRobotLife();
        initRobotDraggable();
    }
    
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        icon.className = currentTheme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
    }

    // Smooth scroll for nav links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

const animStyle = document.createElement('style');
animStyle.textContent = `
    @keyframes slideUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(animStyle);

// --- Luxer Chatbot Logic ---

function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    chatWindow.classList.toggle('active');
    
    // Clear input on open
    if (chatWindow.classList.contains('active')) {
        document.getElementById('user-input').focus();
    }
}

function handleChatMessage(event) {
    event.preventDefault();
    const input = document.getElementById('user-input');
    const text = input.value.trim();
    
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    const robot = document.querySelector('.luxer-robot');
    if (robot) {
        robot.classList.remove('is-happy', 'is-excited');
        robot.classList.add('is-thinking');
    }

    // Simulate thinking
    setTimeout(() => {
        if (robot) robot.classList.remove('is-thinking');
        const responseData = getLuxerResponse(text);
        addMessage(responseData.text, 'bot', responseData.emotion);
    }, 1200);
}

function addMessage(text, sender, emotion = 'neutral') {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = text;
    
    messagesContainer.appendChild(messageDiv);
    
    // Auto scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Trigger mouth animation and emotion for bot responses
    if (sender === 'bot') {
        const robot = document.querySelector('.luxer-robot');
        if (robot) {
            // Apply emotion
            robot.classList.remove('is-happy', 'is-thinking', 'is-excited');
            robot.classList.add(`is-${emotion}`);
            
            robot.classList.add('is-talking');
            // Stop talking after a delay based on message length
            const talkDuration = Math.min(Math.max(text.length * 50, 1000), 5000);
            setTimeout(() => {
                robot.classList.remove('is-talking');
                // Revert to happy smile after talking
                setTimeout(() => {
                    robot.classList.remove(`is-${emotion}`);
                    robot.classList.add('is-happy');
                }, 2500);
            }, talkDuration);
        }
    }
}

function getLuxerResponse(input) {
    const query = input.toLowerCase().trim();
    
    // Greetings
    if (query.includes('hello') || query.includes('hi ') || query === 'hi') {
        return {
            text: "Hey there! I'm Luxer. Looking for something specific from our premium collection?",
            emotion: 'happy'
        };
    }

    if (query.includes('who are you') || query.includes('name')) {
        return {
            text: "I'm Luxer, your futuristic shopping assistant at LUXE. I can tell you about any product on this page!",
            emotion: 'happy'
        };
    }

    // "Show All" or "What products" logic
    if (query.includes('what products') || query.includes('show all') || query.includes('what do you have') || query.includes('products')) {
        const categories = ["Electronics", "Clothing", "Decorations", "Anime"];
        return {
            text: `We have a wide range of premium products across <strong>${categories.join(', ')}</strong>! Looking for a <strong>Quantum X Laptop</strong>, a <strong>Naruto Statue</strong>, or some <strong>Uchiha Apparel</strong>?`,
            emotion: 'happy'
        };
    }

    // Price-related Superlatives
    if (query.includes('expensive') || query.includes('costly') || query.includes('highest price')) {
        const mostExpensive = products.sort((a, b) => b[1].price - a[1].price)[0];
        matchedProduct = { id: mostExpensive[0], ...mostExpensive[1] };
        return {
            text: `The absolute peak of our collection is the <strong>${matchedProduct.name}</strong>, priced at ₹${matchedProduct.price.toLocaleString('en-IN')}. It's truly a masterpiece of modern tech.`,
            emotion: 'excited'
        };
    }

    if (query.includes('cheapest') || query.includes('budget') || query.includes('lowest price')) {
        const cheapest = products.sort((a, b) => a[1].price - b[1].price)[0];
        matchedProduct = { id: cheapest[0], ...cheapest[1] };
        return {
            text: `If you're looking for great value, the <strong>${matchedProduct.name}</strong> is our most accessible premium item at just ₹${matchedProduct.price.toLocaleString('en-IN')}.`,
            emotion: 'happy'
        };
    }

    // Dynamic Product Search Logic
    let matchedProduct = null;
    let products = Object.entries(productsData);

    // 1. Direct match with product name or ID
    for (const [id, data] of products) {
        if (query.includes(data.name.toLowerCase()) || query.includes(id.toLowerCase())) {
            matchedProduct = { id, ...data };
            break;
        }
    }

    // 2. Keyword/Category match if no direct match
    if (!matchedProduct) {
        for (const [id, data] of products) {
            const keywords = data.description.toLowerCase().split(' ');
            if (keywords.some(k => k.length > 3 && query.includes(k))) {
                matchedProduct = { id, ...data };
                break;
            }
        }
    }

    if (matchedProduct) {
        return {
            text: `
                <strong>${matchedProduct.name}</strong><br>
                Price: ₹${matchedProduct.price.toLocaleString('en-IN')}<br>
                <p style="margin: 0.5rem 0; font-size: 0.85rem;">${matchedProduct.description.substring(0, 100)}...</p>
                <button onclick="openProductModal('${matchedProduct.id}')" style="background: var(--accent); border: none; color: white; padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; cursor: pointer; margin-top: 5px;">View Full Specs</button>
            `,
            emotion: 'excited'
        };
    }

    // Help
    if (query.includes('help') || query.includes('support')) {
        return {
            text: "I can help you explore our collection! Try asking about 'electronics', 'clothing', or our new 'Anime' collection. I can even tell you about specific items like 'Naruto', 'Gojo', or the 'Uchiha jacket'.",
            emotion: 'happy'
        };
    }

    // Default Fallback
    return {
        text: "That sounds interesting! I'm not quite sure about that specific detail, but check our 'Featured Products' section for the latest tech!",
        emotion: 'thinking'
    };
}

// --- Search Logic ---
function initSearch() {
    const searchInput = document.getElementById('product-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.product-card');
        const buttons = document.querySelectorAll('.filter-btn');

        // Reset category filter buttons when searching
        if (query.length > 0) {
            buttons.forEach(btn => {
                if (btn.getAttribute('onclick').includes("'all'")) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const category = card.getAttribute('data-category').toLowerCase();
            
            if (title.includes(query) || category.includes(query)) {
                card.style.display = 'flex';
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
                setTimeout(() => {
                    if (card.classList.contains('hidden')) {
                        card.style.display = 'none';
                    }
                }, 400);
            }
        });
    });
}
let isRobotDragging = false;
let isRobotReturning = false;

// --- Robot Life Logic ---
function initRobotLife() {
    const robot = document.querySelector('.luxer-robot');
    const widget = document.getElementById('luxer-widget');
    if (!robot || !widget) return;

    // Global Mouse Tracking
    window.addEventListener('mousemove', (e) => {
        if (isRobotDragging || isRobotReturning) return; // Skip tracking while dragging or flying back
        const rect = robot.getBoundingClientRect();
        const robotX = rect.left + rect.width / 2;
        const robotY = rect.top + rect.height / 2;
        
        // Calculate raw distance and clamp it for subtle movements
        const deltaX = (e.clientX - robotX) / window.innerWidth * 40; // Max 20px tilt
        const deltaY = (e.clientY - robotY) / window.innerHeight * 40;

        // Apply slight tilt to robot head and torso
        const head = robot.querySelector('.robot-head');
        const torso = robot.querySelector('.robot-torso');
        const pupils = robot.querySelectorAll('.robot-pupil');
        
        if (head) head.style.transform = `translate(${deltaX * 0.2}px, ${deltaY * 0.2}px) rotateX(${-deltaY * 0.5}deg) rotateY(${deltaX * 0.5}deg)`;
        if (torso) torso.style.transform = `rotateX(${-deltaY * 0.2}deg) rotateY(${deltaX * 0.2}deg)`;

        // Pupil tracking logic (Move within eye bounds)
        pupils.forEach(pupil => {
            const pupilX = (e.clientX - robotX) / window.innerWidth * 100;
            const pupilY = (e.clientY - robotY) / window.innerHeight * 100;
            
            // Clamp pupil movement to 1px radius
            const moveX = Math.max(-1, Math.min(1, pupilX / 20));
            const moveY = Math.max(-1.5, Math.min(1.5, pupilY / 20));
            
            pupil.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        });

        // Trigger "Excited" emotion when cursor is near
        const distance = Math.sqrt(Math.pow(e.clientX - robotX, 2) + Math.pow(e.clientY - robotY, 2));
        if (distance < 150) {
            if (!robot.classList.contains('is-talking') && !robot.classList.contains('is-thinking')) {
                robot.classList.remove('is-happy');
                robot.classList.add('is-excited');
            }
        } else {
            if (robot.classList.contains('is-excited') && !robot.classList.contains('is-talking') && !robot.classList.contains('is-thinking')) {
                robot.classList.remove('is-excited');
                robot.classList.add('is-happy');
            }
        }
    });

    // Handle when user stops moving or leaves (Not really used for global now, but kept for context)
    window.addEventListener('blur', () => {
        const head = robot.querySelector('.robot-head');
        const torso = robot.querySelector('.robot-torso');
        const pupils = robot.querySelectorAll('.robot-pupil');
        if (head) head.style.transform = '';
        if (torso) torso.style.transform = '';
        pupils.forEach(p => p.style.transform = '');
    });

    // Idle Micro-Twitches
    setInterval(() => {
        if (!robot.classList.contains('is-talking') && !robot.classList.contains('is-thinking')) {
            const eyebrows = robot.querySelectorAll('.robot-eyebrow');
            eyebrows.forEach(eb => {
                eb.style.transform = `translateY(${Math.random() * 1}px) rotate(${(Math.random() - 0.5) * 4}deg)`;
            });
            
            setTimeout(() => {
                eyebrows.forEach(eb => eb.style.transform = '');
            }, 300);
        }
    }, 4000);
}
// --- Robot Draggable Logic ---
function initRobotDraggable() {
    const robot = document.querySelector('.luxer-robot');
    if (!robot) return;

    let startX, startY;
    let currentX = 0, currentY = 0;

    const dragStart = (e) => {
        if (e.target.closest('button')) return; // Don't drag if clicking buttons
        
        isRobotDragging = true;
        robot.classList.add('is-dragging');
        robot.classList.remove('is-returning');
        
        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
        
        startX = clientX - currentX;
        startY = clientY - currentY;
        
        robot.classList.add('is-thinking');
    };

    const dragMove = (e) => {
        if (!isRobotDragging) return;
        
        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        
        currentX = clientX - startX;
        currentY = clientY - startY;
        
        // Apply tilt based on drag direction (inertia effect)
        const tiltX = currentY / 10;
        const tiltY = -currentX / 10;
        
        robot.style.transform = `translate(${currentX}px, ${currentY}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    };

    const dragEnd = () => {
        if (!isRobotDragging) return;
        
        isRobotDragging = false;
        isRobotReturning = true;
        robot.classList.remove('is-dragging');
        robot.classList.add('is-returning');
        
        // Use requestAnimationFrame to ensure the browser captures the transition from the dragged position
        requestAnimationFrame(() => {
            currentX = 0;
            currentY = 0;
            robot.style.transform = '';
            
            robot.classList.remove('is-thinking');
            
            // Trigger landing bounce after flight completes (sync with CSS transition duration)
            setTimeout(() => {
                robot.classList.remove('is-returning');
                robot.classList.add('is-landing');
                isRobotReturning = false; // Resume gaze tracking after landing
                
                setTimeout(() => {
                    robot.classList.remove('is-landing');
                }, 500);
            }, 600);
        });
    };

    robot.addEventListener('mousedown', dragStart);
    window.addEventListener('mousemove', dragMove);
    window.addEventListener('mouseup', dragEnd);
    
    // Touch Support
    robot.addEventListener('touchstart', dragStart, { passive: true });
    window.addEventListener('touchmove', dragMove, { passive: false });
    window.addEventListener('touchend', dragEnd);
}
