// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Load saved preferences
    loadPreferences();
    
    // Load favorite items
    loadFavorites();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set up order functionality
    setupOrderFunctionality();
});

// Load saved preferences from localStorage
function loadPreferences() {
    const savedRestriction = localStorage.getItem('dietaryRestriction');
    if (savedRestriction) {
        document.getElementById('dietary-restriction').value = savedRestriction;
    }
}

// Save preferences to localStorage
function savePreferences(restriction) {
    localStorage.setItem('dietaryRestriction', restriction);
}

// Load favorite items from localStorage
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favoriteItems')) || [];
    
    // Check the checkboxes for favorite items
    favorites.forEach(itemName => {
        const checkbox = document.querySelector(`.favorite-checkbox[data-item="${itemName}"]`);
        if (checkbox) {
            checkbox.checked = true;
        }
    });
}

// Save favorite items to localStorage
function saveFavorites() {
    const checkboxes = document.querySelectorAll('.favorite-checkbox');
    const favorites = [];
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            favorites.push(checkbox.dataset.item);
        }
    });
    
    localStorage.setItem('favoriteItems', JSON.stringify(favorites));
}

// Set up event listeners
function setupEventListeners() {
    // Preferences form submission
    const preferencesForm = document.getElementById('preferences-form');
    if (preferencesForm) {
        preferencesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const restriction = document.getElementById('dietary-restriction').value;
            savePreferences(restriction);
            alert('Preferences saved!');
        });
    }
    
    // Favorite checkboxes
    const checkboxes = document.querySelectorAll('.favorite-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            saveFavorites();
        });
    });
    
    // Order form submission
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const customerName = document.getElementById('customer-name').value;
            const tableNumber = document.getElementById('table-number').value;
            const specialRequests = document.getElementById('special-requests').value;
            const orderItems = getCurrentOrder();
            
            // Create order object
            const order = {
                customerName,
                tableNumber,
                specialRequests,
                orderItems,
                timestamp: new Date().toISOString()
            };
            
            // Save order to localStorage
            saveOrder(order);
            
            // Show confirmation
            alert('Order submitted successfully!');
            
            // Reset form
            orderForm.reset();
        });
    }
}

// Save order to localStorage
function saveOrder(order) {
    // Get existing orders or initialize empty array
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Add new order
    orders.push(order);
    
    // Save back to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));
}



// Setup order functionality
function setupOrderFunctionality() {
    // Add event listeners to favorite checkboxes for order functionality
    const checkboxes = document.querySelectorAll('.favorite-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const item = this.dataset.item;
            const row = this.closest('tr');
            const priceText = row.cells[2].textContent;
            // Remove any non-numeric characters except the decimal point (handles ₹, $, commas, etc.)
            const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
            
            if (this.checked) {
                addToOrder(item, price);
            } else {
                removeFromOrder(item);
            }
        });
    });
    
    // Add checkout button
    const orderSection = document.getElementById('order-section');
    const checkoutBtn = document.createElement('button');
    checkoutBtn.id = 'checkout-btn';
    checkoutBtn.textContent = 'Generate Receipt';
    checkoutBtn.style.cssText = `
        background-color: #ffa500;
        color: white;
        border: none;
        padding: 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: bold;
        transition: background-color 0.3s ease;
        margin-top: 1rem;
        width: 100%;
    `;
    checkoutBtn.addEventListener('click', function() {
        generateReceipt();
    });
    orderSection.appendChild(checkoutBtn);
}

// Current order state
let currentOrder = [];

// Add item to order
function addToOrder(item, price) {
    currentOrder.push({item, price});
}

// Remove item from order
function removeFromOrder(item) {
    currentOrder = currentOrder.filter(orderItem => orderItem.item !== item);
}

// Get current order
function getCurrentOrder() {
    return currentOrder;
}

// Generate receipt
function generateReceipt() {
    if (currentOrder.length === 0) {
        alert('Please select items by checking the checkboxes first!');
        return;
    }
    
    // Get customer info
    const customerName = document.getElementById('customer-name').value || 'Customer';
    const tableNumber = document.getElementById('table-number').value || 'N/A';
    
    // Create receipt content
    let receiptContent = `Spice Street - Receipt\n\n`;
    receiptContent += `Customer: ${customerName}\n`;
    receiptContent += `Table: ${tableNumber}\n`;
    receiptContent += `Date: ${new Date().toLocaleString()}\n\n`;
    receiptContent += `--------------------------------\n`;
    
    let total = 0;
    currentOrder.forEach(orderItem => {
        receiptContent += `${orderItem.item}: ₹${orderItem.price.toFixed(2)}\n`;
        total += orderItem.price;
    });
    
    receiptContent += `--------------------------------\n`;
    receiptContent += `Total: ₹${total.toFixed(2)}\n\n`;
    receiptContent += `Thank you for dining with us!`;
    
    // Show receipt in alert
    alert(receiptContent);
}

// Utility function to display saved data (for debugging)
function displaySavedData() {
    console.log('Dietary Restriction:', localStorage.getItem('dietaryRestriction'));
    console.log('Favorite Items:', JSON.parse(localStorage.getItem('favoriteItems') || '[]'));
    console.log('Orders:', JSON.parse(localStorage.getItem('orders') || '[]'));
}