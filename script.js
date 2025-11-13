// Global State
let currentMode = 'delivery'; // delivery, pickup, reservation
let cart = [];
let orders = [];
let reservations = [];
let currentRestaurant = null;

// Sample Data
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "30-40 min",
        image: "https://via.placeholder.com/400x200/FF2B85/FFFFFF?text=Pizza+Palace",
        menu: [
            { id: 1, name: "Margherita Pizza", description: "Classic tomato and mozzarella", price: 800, image: "https://via.placeholder.com/80" },
            { id: 2, name: "Pepperoni Pizza", description: "Spicy pepperoni and cheese", price: 950, image: "https://via.placeholder.com/80" },
            { id: 3, name: "Pasta Carbonara", description: "Creamy pasta with bacon", price: 750, image: "https://via.placeholder.com/80" }
        ]
    },
    {
        id: 2,
        name: "Burger House",
        cuisine: "Fast Food",
        rating: 4.3,
        deliveryTime: "25-35 min",
        image: "https://via.placeholder.com/400x200/FF2B85/FFFFFF?text=Burger+House",
        menu: [
            { id: 4, name: "Classic Burger", description: "Beef patty with veggies", price: 600, image: "https://via.placeholder.com/80" },
            { id: 5, name: "Chicken Burger", description: "Grilled chicken burger", price: 650, image: "https://via.placeholder.com/80" },
            { id: 6, name: "French Fries", description: "Crispy golden fries", price: 250, image: "https://via.placeholder.com/80" }
        ]
    },
    {
        id: 3,
        name: "Sushi Express",
        cuisine: "Japanese",
        rating: 4.7,
        deliveryTime: "35-45 min",
        image: "https://via.placeholder.com/400x200/FF2B85/FFFFFF?text=Sushi+Express",
        menu: [
            { id: 7, name: "Salmon Sushi", description: "Fresh salmon rolls", price: 1200, image: "https://via.placeholder.com/80" },
            { id: 8, name: "Tuna Sushi", description: "Premium tuna rolls", price: 1100, image: "https://via.placeholder.com/80" }
        ]
    },
    {
        id: 4,
        name: "Spice Garden",
        cuisine: "Pakistani",
        rating: 4.6,
        deliveryTime: "40-50 min",
        image: "https://via.placeholder.com/400x200/FF2B85/FFFFFF?text=Spice+Garden",
        menu: [
            { id: 9, name: "Biryani", description: "Fragrant rice with meat", price: 900, image: "https://via.placeholder.com/80" },
            { id: 10, name: "Karahi", description: "Spicy curry", price: 1000, image: "https://via.placeholder.com/80" }
        ]
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Show splash screen first
    setTimeout(() => {
        showScreen('intro-slides');
        startIntroSlides();
    }, 2000);
    
    // Load saved data
    loadSavedData();
    
    // Setup event listeners
    setupEventListeners();
});

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
    
    // Load content when showing specific screens
    if (screenId === 'home-screen') {
        loadRestaurants();
    } else if (screenId === 'orders-screen') {
        loadOrders();
    } else if (screenId === 'reservations-screen') {
        loadReservations();
    }
}

// Intro Slides
let currentSlide = 0;
const totalSlides = 3;

function startIntroSlides() {
    const slides = document.querySelectorAll('.intro-slide');
    const dots = document.querySelectorAll('.dot');
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (slides[index]) {
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }
    }
    
    // Auto-advance slides
    const slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }, 3000);
    
    // Click on dots to navigate
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            clearInterval(slideInterval);
        });
    });
    
    // Skip button
    document.querySelector('.skip-btn').addEventListener('click', () => {
        clearInterval(slideInterval);
        showLogin();
    });
}

function showLogin() {
    showScreen('login-screen');
}

// Login/Signup Tabs
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    const signupFields = document.getElementById('signup-fields');
    if (tab === 'signup') {
        signupFields.style.display = 'block';
    } else {
        signupFields.style.display = 'none';
    }
}

// Auth Form Submit
document.getElementById('auth-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate login
    showScreen('home-screen');
    loadRestaurants();
});

function loginWithGoogle() {
    // Simulate Google login
    showScreen('home-screen');
    loadRestaurants();
}

// Restaurant Login
function showRestaurantLogin() {
    showScreen('restaurant-login');
}

function restaurantLogin(e) {
    e.preventDefault();
    showScreen('restaurant-dashboard');
    showDashboardScreen('dashboard-overview');
}

// Mode Switching (Delivery/Pickup/Reservation)
function switchMode(mode) {
    currentMode = mode;
    
    // Update active tab
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Reload restaurants with mode-specific content
    loadRestaurants();
}

// Load Restaurants
function loadRestaurants() {
    const restaurantList = document.getElementById('restaurant-list');
    const reservationList = document.getElementById('reservation-list');
    
    restaurantList.innerHTML = '';
    reservationList.innerHTML = '';
    
    restaurants.forEach(restaurant => {
        const card = createRestaurantCard(restaurant);
        restaurantList.appendChild(card);
        
        // Also add to reservation list
        const resCard = createRestaurantCard(restaurant);
        reservationList.appendChild(resCard);
    });
}

function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.onclick = () => showRestaurantDetail(restaurant);
    
    card.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}">
        <div class="restaurant-card-content">
            <h3>${restaurant.name}</h3>
            <p>${restaurant.cuisine}</p>
            <div class="rating">
                <span>⭐ ${restaurant.rating}</span>
                <span>•</span>
                <span>${restaurant.deliveryTime}</span>
            </div>
            <button class="btn-primary btn-small" onclick="event.stopPropagation(); showRestaurantDetail(${JSON.stringify(restaurant).replace(/"/g, '&quot;')})">
                ${currentMode === 'reservation' ? 'Reserve Table' : 'Order Now'}
            </button>
        </div>
    `;
    
    return card;
}

// Restaurant Detail
function showRestaurantDetail(restaurant) {
    currentRestaurant = restaurant;
    showScreen('restaurant-detail');
    
    // Update restaurant info
    document.getElementById('restaurant-name').textContent = restaurant.name;
    document.getElementById('restaurant-image').src = restaurant.image;
    
    // Load menu
    loadMenu(restaurant.menu);
    
    // Show/hide reservation tab based on mode
    const resTab = document.getElementById('reservation-tab');
    if (currentMode === 'reservation') {
        resTab.style.display = 'block';
        switchDetailTab('reservation');
    } else {
        resTab.style.display = 'none';
        switchDetailTab('menu');
    }
}

function switchDetailTab(tab) {
    document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`${tab}-content`).classList.add('active');
}

function loadMenu(menuItems) {
    const menuContainer = document.getElementById('menu-items');
    menuContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-item-card';
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">Rs. ${item.price}</span>
                    <button class="btn-add" onclick="addToCart(${item.id})">Add</button>
                </div>
            </div>
        `;
        menuContainer.appendChild(menuCard);
    });
    
    updateCartCount();
}

// Cart Management
function addToCart(itemId) {
    const restaurant = currentRestaurant;
    const item = restaurant.menu.find(m => m.id === itemId);
    
    if (item) {
        const cartItem = cart.find(c => c.id === itemId);
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1,
                restaurantId: restaurant.id,
                restaurantName: restaurant.name
            });
        }
        updateCartCount();
        showNotification('Item added to cart!');
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function showCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    showScreen('checkout-screen');
    loadCheckoutItems();
}

function loadCheckoutItems() {
    const orderItems = document.getElementById('order-items');
    orderItems.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'order-item';
        itemDiv.style.cssText = 'display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #E0E0E0;';
        itemDiv.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>${item.quantity} x Rs. ${item.price}</p>
            </div>
            <strong>Rs. ${itemTotal}</strong>
        `;
        orderItems.appendChild(itemDiv);
    });
    
    const deliveryFee = 150;
    const total = subtotal + deliveryFee;
    
    document.getElementById('subtotal').textContent = `Rs. ${subtotal}`;
    document.getElementById('total').textContent = `Rs. ${total}`;
}

function placeOrder() {
    const address = document.getElementById('delivery-address').value;
    if (!address && currentMode !== 'pickup') {
        showNotification('Please enter delivery address');
        return;
    }
    
    const order = {
        id: Date.now(),
        restaurant: currentRestaurant.name,
        items: [...cart],
        address: address,
        mode: currentMode,
        date: new Date().toLocaleString(),
        status: 'preparing',
        total: calculateTotal()
    };
    
    orders.push(order);
    cart = [];
    saveData();
    
    showSuccessModal('Order Placed!', `Your order has been placed successfully. Estimated delivery time: ${currentRestaurant.deliveryTime}`);
    showScreen('home-screen');
}

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return subtotal + 150; // delivery fee
}

// Reservation
function handleReservation(e) {
    e.preventDefault();
    
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const requests = document.getElementById('res-requests').value;
    const preOrder = document.getElementById('pre-order').checked;
    
    const reservation = {
        id: Date.now(),
        restaurant: currentRestaurant.name,
        restaurantId: currentRestaurant.id,
        date: date,
        time: time,
        guests: guests,
        requests: requests,
        preOrder: preOrder,
        status: 'confirmed',
        createdAt: new Date().toLocaleString()
    };
    
    reservations.push(reservation);
    saveData();
    
    // Generate QR code (simulated)
    const qrCode = generateQRCode(reservation.id);
    
    showSuccessModal('Reservation Confirmed!', `Your table has been reserved for ${guests} guests on ${date} at ${time}. Your booking ID: ${reservation.id}`);
    showScreen('home-screen');
}

function generateQRCode(id) {
    // In a real app, this would generate an actual QR code
    return `QR-${id}`;
}

// Orders Screen
function loadOrders() {
    const ordersContainer = document.getElementById('orders-container');
    ordersContainer.innerHTML = '';
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">No orders yet</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        const statusClass = order.status === 'delivered' ? 'delivered' : 
                           order.status === 'ready' ? 'ready' : 'preparing';
        
        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <strong>${order.restaurant}</strong>
                    <p style="color: #666; font-size: 14px; margin-top: 5px;">${order.date}</p>
                </div>
                <span class="status-badge ${statusClass}">${order.status}</span>
            </div>
            <div style="margin: 15px 0;">
                ${order.items.map(item => `<p>${item.quantity}x ${item.name}</p>`).join('')}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                <strong style="color: #FF2B85; font-size: 18px;">Rs. ${order.total}</strong>
                <button class="btn-sm btn-primary" onclick="reorder(${order.id})">Reorder</button>
            </div>
        `;
        ordersContainer.appendChild(orderCard);
    });
}

function reorder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        cart = [...order.items];
        showNotification('Items added to cart!');
        showScreen('home-screen');
    }
}

// Reservations Screen
function loadReservations() {
    const reservationsContainer = document.getElementById('reservations-container');
    reservationsContainer.innerHTML = '';
    
    if (reservations.length === 0) {
        reservationsContainer.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">No reservations yet</p>';
        return;
    }
    
    reservations.forEach(reservation => {
        const resCard = document.createElement('div');
        resCard.className = 'reservation-card';
        
        const statusClass = reservation.status === 'confirmed' ? 'confirmed' : 'pending';
        
        resCard.innerHTML = `
            <div class="reservation-header">
                <div>
                    <strong>${reservation.restaurant}</strong>
                    <p style="color: #666; font-size: 14px; margin-top: 5px;">${reservation.date} at ${reservation.time}</p>
                </div>
                <span class="status-badge ${statusClass}">${reservation.status}</span>
            </div>
            <div style="margin: 15px 0;">
                <p><strong>Guests:</strong> ${reservation.guests}</p>
                ${reservation.requests ? `<p><strong>Special Requests:</strong> ${reservation.requests}</p>` : ''}
                ${reservation.preOrder ? '<p style="color: #FF2B85;">✓ Pre-ordered food for dine-in</p>' : ''}
            </div>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button class="btn-sm" onclick="cancelReservation(${reservation.id})">Cancel</button>
                <button class="btn-sm btn-primary" onclick="modifyReservation(${reservation.id})">Modify</button>
            </div>
        `;
        reservationsContainer.appendChild(resCard);
    });
}

function cancelReservation(id) {
    if (confirm('Are you sure you want to cancel this reservation?')) {
        reservations = reservations.filter(r => r.id !== id);
        saveData();
        loadReservations();
        showNotification('Reservation cancelled');
    }
}

function modifyReservation(id) {
    const reservation = reservations.find(r => r.id === id);
    if (reservation) {
        const restaurant = restaurants.find(r => r.id === reservation.restaurantId);
        if (restaurant) {
            currentRestaurant = restaurant;
            currentMode = 'reservation';
            showScreen('restaurant-detail');
            switchDetailTab('reservation');
            
            // Pre-fill form
            document.getElementById('res-date').value = reservation.date;
            document.getElementById('res-time').value = reservation.time;
            document.getElementById('res-guests').value = reservation.guests;
            document.getElementById('res-requests').value = reservation.requests || '';
            document.getElementById('pre-order').checked = reservation.preOrder;
        }
    }
}

// Restaurant Dashboard
function showDashboardScreen(screenId) {
    document.querySelectorAll('.dashboard-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(screenId).classList.add('active');
    event.target.classList.add('active');
    
    // Update dashboard title
    const titles = {
        'dashboard-overview': 'Dashboard',
        'dashboard-reservations': 'Reservations',
        'dashboard-orders': 'Orders',
        'dashboard-menu': 'Menu Management',
        'dashboard-analytics': 'Analytics & Reports',
        'dashboard-settings': 'Settings'
    };
    document.getElementById('dashboard-title').textContent = titles[screenId] || 'Dashboard';
    
    // Load specific content
    if (screenId === 'dashboard-menu') {
        loadDashboardMenu();
    } else if (screenId === 'dashboard-orders') {
        loadDashboardOrders();
    }
}

function loadDashboardMenu() {
    const menuList = document.getElementById('dashboard-menu-list');
    menuList.innerHTML = '';
    
    // Use first restaurant's menu as example
    const restaurant = restaurants[0];
    restaurant.menu.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-item-dashboard';
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <div class="price">Rs. ${item.price}</div>
            <div style="display: flex; gap: 10px;">
                <button class="btn-sm btn-primary">Edit</button>
                <button class="btn-sm">Delete</button>
            </div>
        `;
        menuList.appendChild(menuCard);
    });
}

function loadDashboardOrders() {
    const ordersList = document.getElementById('dashboard-orders-list');
    ordersList.innerHTML = '';
    
    // Show sample orders
    const sampleOrders = [
        { id: 1234, customer: 'Ali Ahmed', items: '2x Pizza, 1x Pasta', total: 1500, status: 'preparing' },
        { id: 1235, customer: 'Sara Khan', items: '1x Burger, 2x Fries', total: 800, status: 'ready' },
        { id: 1236, customer: 'Ahmed Ali', items: '3x Biryani', total: 2700, status: 'preparing' }
    ];
    
    sampleOrders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        const statusClass = order.status === 'ready' ? 'ready' : 'preparing';
        const nextStatus = order.status === 'preparing' ? 'ready' : 'delivered';
        const nextAction = order.status === 'preparing' ? 'Mark Ready' : 'Mark Delivered';
        
        orderCard.innerHTML = `
            <div class="order-header">
                <strong>Order #${order.id}</strong>
                <span class="status-badge ${statusClass}">${order.status}</span>
            </div>
            <p>Customer: ${order.customer}</p>
            <p>Items: ${order.items}</p>
            <p>Total: Rs. ${order.total}</p>
            <div class="order-actions">
                <button class="btn-sm btn-primary" onclick="updateOrderStatus(${order.id}, '${nextStatus}')">${nextAction}</button>
                <button class="btn-sm">View Details</button>
            </div>
        `;
        ordersList.appendChild(orderCard);
    });
}

function switchOrderTab(tab) {
    document.querySelectorAll('.order-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    // In a real app, filter orders by type
}

function updateOrderStatus(orderId, status) {
    showNotification(`Order #${orderId} marked as ${status}`);
    loadDashboardOrders();
}

function showAddMenuItem() {
    alert('Add Menu Item feature - In a real app, this would open a form to add new menu items.');
}

function exportReport(format) {
    showNotification(`Exporting report as ${format.toUpperCase()}...`);
    // In a real app, this would generate and download the report
}

// Utility Functions
function showNotification(message) {
    // Simple notification - in a real app, use a toast library
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #FF2B85;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showSuccessModal(title, message) {
    document.getElementById('success-title').textContent = title;
    document.getElementById('success-message').textContent = message;
    document.getElementById('success-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('success-modal').classList.remove('active');
}

// Data Persistence
function saveData() {
    localStorage.setItem('foodpanda_cart', JSON.stringify(cart));
    localStorage.setItem('foodpanda_orders', JSON.stringify(orders));
    localStorage.setItem('foodpanda_reservations', JSON.stringify(reservations));
}

function loadSavedData() {
    const savedCart = localStorage.getItem('foodpanda_cart');
    const savedOrders = localStorage.getItem('foodpanda_orders');
    const savedReservations = localStorage.getItem('foodpanda_reservations');
    
    if (savedCart) cart = JSON.parse(savedCart);
    if (savedOrders) orders = JSON.parse(savedOrders);
    if (savedReservations) reservations = JSON.parse(savedReservations);
}

// Event Listeners Setup
function setupEventListeners() {
    // Close modal on outside click
    document.getElementById('success-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Set minimum date for reservation to today
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

