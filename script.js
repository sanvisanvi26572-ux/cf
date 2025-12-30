// Menu Items Data with realistic food images
const menuItems = {
    veg: [
        // Juices
        { name: 'Watermelon Juice', price: 60, icon: '🍉', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500' },
        { name: 'Orange Juice', price: 55, icon: '🍊', image: 'https://images.unsplash.com/photo-1592935179692-ee536e71d6f5?w=500' },
        { name: 'Apple Juice', price: 65, icon: '🍎', image: 'https://images.unsplash.com/photo-1580836818898-0114b735b57e?w=500' },
        { name: 'Banana Juice', price: 50, icon: '🍌', image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=500' },
        { name: 'Kiwi Juice', price: 70, icon: '🥝', image: 'https://images.unsplash.com/photo-1528821128474-27fc963b496a?w=500' },
        { name: 'Chiku Juice', price: 60, icon: '🥑', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500' },
        { name: 'Pineapple Juice', price: 65, icon: '🍍', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500' },
        { name: 'Mixed Fruit Juice', price: 80, icon: '🍹', image: 'https://images.unsplash.com/photo-1550828520-4cb496926fc9?w=500' },
        // Rice Dishes
        { name: 'Veg Fried Rice', price: 120, icon: '🍚', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500' },
        { name: 'Jeera Rice', price: 90, icon: '🍚', image: 'https://images.unsplash.com/photo-1578442971856-3da4cb3cde92?w=500' },
        { name: 'Lemon Rice', price: 100, icon: '🍋', image: 'https://images.unsplash.com/photo-1541216970279-affbfdd55be8?w=500' },
        { name: 'Curd Rice', price: 85, icon: '🍚', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500' },
        { name: 'Tomato Rice', price: 95, icon: '🍅', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
        // Roti & Parota
        { name: 'Plain Roti', price: 15, icon: '🫓', image: 'https://images.unsplash.com/photo-1603123863665-c09c48884a64?w=500' },
        { name: 'Butter Roti', price: 20, icon: '🫓', image: 'https://images.unsplash.com/photo-1574794808830-7f4c612bf793?w=500' },
        { name: 'Garlic Roti', price: 25, icon: '🫓', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' },
        { name: 'Plain Parota', price: 25, icon: '🥟', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
        { name: 'Butter Parota', price: 30, icon: '🥟', image: 'https://images.unsplash.com/photo-1608367847622-62fd2f3e8b2c?w=500' },
        { name: 'Kerala Parota', price: 35, icon: '🥟', image: 'https://images.unsplash.com/photo-1563379091339-03246963d4b9?w=500' },
        // Paneer Dishes
        { name: 'Paneer Butter Masala', price: 180, icon: '🧀', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500' },
        { name: 'Paneer Tikka', price: 170, icon: '🧀', image: 'https://images.unsplash.com/photo-1605864567225-838ce4b6c80d?w=500' },
        { name: 'Paneer Curry', price: 150, icon: '🧀', image: 'https://images.unsplash.com/photo-1598605272254-16f4c2b3c752?w=500' },
        { name: 'Kadai Paneer', price: 180, icon: '🧀', image: 'https://images.unsplash.com/photo-1571934811356-5cc061852682?w=500' },
        { name: 'Shahi Paneer', price: 190, icon: '🧀', image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=500' }
    ],
    nonVeg: [
        // Biryani & Rice
        { name: 'Chicken Biryani', price: 180, icon: '🍛', image: 'https://images.unsplash.com/photo-1687808150812-36e0d85ecf69?w=500' },
        { name: 'Mutton Biryani', price: 220, icon: '🍛', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
        { name: 'Prawn Biryani', price: 240, icon: '🍛', image: 'https://images.unsplash.com/photo-1616362321468-1ca30c7e0eaa?w=500' },
        { name: 'Egg Fried Rice', price: 130, icon: '🍚', image: 'https://images.unsplash.com/photo-1585730623988-1d574d6a47f1?w=500' },
        { name: 'Chicken Fried Rice', price: 150, icon: '🍚', image: 'https://images.unsplash.com/photo-1598808507824-7e0c8be2340b?w=500' },
        // Curries
        { name: 'Chicken Curry', price: 160, icon: '🍗', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
        { name: 'Mutton Curry', price: 200, icon: '🍖', image: 'https://images.unsplash.com/photo-1607334797303-8e1d70ccd947?w=500' },
        { name: 'Chicken Masala', price: 170, icon: '🍗', image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=500' },
        { name: 'Butter Chicken', price: 180, icon: '🍗', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
        { name: 'Kadai Chicken', price: 180, icon: '🍗', image: 'https://images.unsplash.com/photo-1582910649503-be3e481912c6?w=500' },
        { name: 'Chicken Korma', price: 190, icon: '🍗', image: 'https://images.unsplash.com/photo-1607310273804-fe46a0f6b237?w=500' },
        // Grilled Items
        { name: 'Shawarma', price: 120, icon: '🌯', image: 'https://images.unsplash.com/photo-1572352514796-017c388d2b36?w=500' },
        { name: 'Chicken Tikka', price: 200, icon: '🍗', image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=500' },
        { name: 'Chicken Kebab', price: 190, icon: '🍢', image: 'https://images.unsplash.com/photo-1588168333984-ff9c07276294?w=500' },
        { name: 'Kaima', price: 150, icon: '🍖', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
        // Fish Dishes
        { name: 'Fish Kebab', price: 180, icon: '🐟', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65c4?w=500' },
        { name: 'Fish Curry', price: 150, icon: '🐟', image: 'https://images.unsplash.com/photo-1585039990094-55d9957e55a2?w=500' },
        { name: 'Fish Fry', price: 180, icon: '🐟', image: 'https://images.unsplash.com/photo-1592167147047-ce392c9a2d3e?w=500' },
        { name: 'Grilled Fish', price: 200, icon: '🐟', image: 'https://images.unsplash.com/photo-1598749814258-2fc3f3006193?w=500' }
    ]
};

// Cart object to store ordered items
let cart = {};

// Initialize the page
function init() {
    displayMenuItems();
    updateCartDisplay();
    setupFloatingCartButton();
}

// Display menu items
function displayMenuItems() {
    const vegContainer = document.getElementById('veg-items');
    const nonVegContainer = document.getElementById('non-veg-items');

    // Display veg items
    menuItems.veg.forEach(item => {
        const itemElement = createMenuItem(item, 'veg');
        vegContainer.appendChild(itemElement);
    });

    // Display non-veg items
    menuItems.nonVeg.forEach(item => {
        const itemElement = createMenuItem(item, 'non-veg');
        nonVegContainer.appendChild(itemElement);
    });
}

// Create menu item element
function createMenuItem(item, type) {
    const itemDiv = document.createElement('div');
    itemDiv.className = `menu-item ${type}`;
    itemDiv.innerHTML = `
        <div class="item-image" style="background-image: url('${item.image}')"></div>
        <div class="item-icon">${item.icon}</div>
        <div class="item-name">${item.name}</div>
        <div class="item-price">₹${item.price}</div>
    `;
    
    itemDiv.addEventListener('click', () => {
        addToCart(item, type);
    });

    return itemDiv;
}

// Add item to cart
function addToCart(item, type) {
    const cartKey = `${type}-${item.name}`;
    
    if (cart[cartKey]) {
        cart[cartKey].quantity += 1;
    } else {
        cart[cartKey] = {
            name: item.name,
            price: item.price,
            quantity: 1,
            icon: item.icon,
            type: type
        };
    }

    updateCartDisplay();
}

// Remove item from cart
function removeFromCart(cartKey) {
    if (cart[cartKey] && cart[cartKey].quantity > 1) {
        cart[cartKey].quantity -= 1;
    } else {
        delete cart[cartKey];
    }
    updateCartDisplay();
}

// Remove item completely from cart
function removeItemCompletely(cartKey) {
    delete cart[cartKey];
    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const mobileCartCount = document.getElementById('mobile-cart-count');
    const totalPrice = document.getElementById('total-price');
    const orderBtn = document.getElementById('order-btn');

    // Calculate total items and price
    let itemCount = 0;
    let total = 0;

    for (const key in cart) {
        itemCount += cart[key].quantity;
        total += cart[key].price * cart[key].quantity;
    }

    cartCount.textContent = itemCount;
    mobileCartCount.textContent = itemCount;
    totalPrice.textContent = total;

    // Enable/disable order button
    orderBtn.disabled = itemCount === 0;

    // Clear previous items
    cartItemsDiv.innerHTML = '';

    if (itemCount === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">No items in cart</p>';
    } else {
        // Display cart items
        for (const key in cart) {
            const item = cart[key];
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.icon} ${item.name}</div>
                    <div class="cart-item-price">₹${item.price} × ${item.quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="control-btn" onclick="removeFromCart('${key}')">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="control-btn" onclick="addToCartFromCart('${key}')">+</button>
                    <button class="control-btn remove" onclick="removeItemCompletely('${key}')" title="Remove">🗑️</button>
                </div>
            `;
            cartItemsDiv.appendChild(itemDiv);
        }
    }
}

// Add item from cart controls
function addToCartFromCart(cartKey) {
    const item = cart[cartKey];
    if (item) {
        addToCart(item, item.type);
    }
}

// Setup floating cart button for mobile
function setupFloatingCartButton() {
    const floatingBtn = document.getElementById('floating-cart-btn');
    const cartContainer = document.getElementById('cart-container');

    floatingBtn.addEventListener('click', () => {
        cartContainer.classList.toggle('active');
    });

    // Close cart when clicking outside
    cartContainer.addEventListener('click', (e) => {
        if (e.target === cartContainer) {
            cartContainer.classList.remove('active');
        }
    });
}

// Place order
document.getElementById('order-btn').addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
        alert('Cart is empty!');
        return;
    }

    let orderSummary = 'Order Summary:\n\n';
    let total = 0;

    for (const key in cart) {
        const item = cart[key];
        total += item.price * item.quantity;
        orderSummary += `${item.icon} ${item.name} - ${item.quantity}x = ₹${item.price * item.quantity}\n`;
    }

    orderSummary += `\nTotal: ₹${total}`;

    if (confirm(orderSummary + '\n\nConfirm order?')) {
        // Create order object
        const orderId = 'ORDER-' + Date.now();
        const order = {
            id: orderId,
            items: JSON.parse(JSON.stringify(cart)),
            total: total,
            status: 'pending',
            createdAt: new Date().toISOString(),
            customerContact: 'customer@example.com'
        };

        // Store order in localStorage (simulating backend)
        let orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Store order in owner notifications
        let ownerNotifications = JSON.parse(localStorage.getItem('ownerNotifications') || '[]');
        ownerNotifications.push({
            orderId: orderId,
            message: `New order received! Total: ₹${total}`,
            timestamp: new Date().toISOString(),
            read: false
        });
        localStorage.setItem('ownerNotifications', JSON.stringify(ownerNotifications));

        alert('Order placed successfully! 🎉\nOrder ID: ' + orderId + '\n\nHotel management has been notified.\nYou will receive updates on your order status.');
        
        // Open owner login page in new window (for demo)
        const ownerWindow = window.open('owner-login.html', '_blank');
        if (ownerWindow) {
            ownerWindow.focus();
        }
        
        cart = {};
        updateCartDisplay();
    }
});

// Initialize the app
init();

