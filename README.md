# Food Hub - Restaurant Menu System

An interactive restaurant menu website that displays food items organized by categories with HTML5 tables, forms for order placement, CSS3 animations, and localStorage for data persistence. Users can select items by checking checkboxes and generate receipts for their orders.

**Note: This is a client-side only application that does not use any external APIs. All data is stored locally in the browser using localStorage.**

## Features Implementation Details

### 1. HTML5 Tables for Structured Data Presentation

**Implementation Location:** [index.html](file:///C:/Users/chait/Downloads/FOOD/index.html) (Lines 45-155)

Each menu category (appetizers, main courses, desserts, beverages) is presented using HTML5 `<table>` elements with proper semantic structure:

```html
<table>
    <thead>
        <tr>
            <th>Item</th>
            <th>Description</th>
            <th>Price</th>
            <th>Favorite</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Crispy Calamari</td>
            <td>Fried squid rings served with marinara sauce</td>
            <td>$12.99</td>
            <td><input type="checkbox" class="favorite-checkbox" data-item="Crispy Calamari"></td>
        </tr>
        <!-- More items -->
    </tbody>
</table>
```

### 2. HTML5 Forms with Validation and Various Input Types

**Implementation Location:** [index.html](file:///C:/Users/chait/Downloads/FOOD/index.html) (Lines 30-42 and Lines 157-193)

#### Preferences Form (Lines 30-42):
- Uses `<select>` dropdown for dietary restrictions
- Implements form submission handling

```html
<form id="preferences-form">
    <label for="dietary-restriction">Dietary Restrictions:</label>
    <select id="dietary-restriction" name="dietary-restriction">
        <option value="none">None</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="vegan">Vegan</option>
        <option value="gluten-free">Gluten-Free</option>
        <option value="dairy-free">Dairy-Free</option>
    </select>
    <button type="submit">Save Preferences</button>
</form>
```

#### Order Form (Lines 157-187):
- Text input for customer name with `required` validation
- Number input for table number with `min`, `max`, and `required` attributes
- Textarea for special requests
- Form validation through HTML5 attributes
- Generate Receipt button for creating order receipts

```html
<form id="order-form">
    <div class="form-group">
        <label for="customer-name">Name:</label>
        <input type="text" id="customer-name" name="customer-name" required>
    </div>
    
    <div class="form-group">
        <label for="table-number">Table Number:</label>
        <input type="number" id="table-number" name="table-number" min="1" max="50" required>
    </div>
    
    <div class="form-group">
        <label for="special-requests">Special Requests:</label>
        <textarea id="special-requests" name="special-requests" rows="4"></textarea>
    </div>
    
    <button type="submit">Submit Order</button>
</form>
```

### 3. CSS3 Keyframe Animations

**Implementation Location:** [styles.css](file:///C:/Users/chait/Downloads/FOOD/styles.css) (Lines 194-215)

Two keyframe animations provide engaging visual effects:

1. **fadeIn Animation** (Lines 194-199):
   Applied to tables for smooth appearance when loading

```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
```

2. **fadeInDown Animation** (Lines 201-210):
   Applied to the header for a welcoming entrance effect

```css
@keyframes fadeInDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

### 4. CSS3 Hover Effects and Transitions

**Implementation Location:** [styles.css](file:///C:/Users/chait/Downloads/FOOD/styles.css) (Lines 108-119 and Lines 137-146)

#### Navigation Links Hover Effect (Lines 108-119):
Smooth color transition on navigation links

```css
nav ul li a {
    color: white;
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background-color 0.3s ease;
}

nav ul li a:hover {
    background-color: #3498db;
}
```

#### Table Rows Hover Effect (Lines 137-146):
Subtle lift effect with shadow when hovering over menu items

```css
tbody tr {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: relative;
}

tbody tr:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    background-color: #fff;
    z-index: 1;
}
```

### 5. JavaScript localStorage API for Data Persistence and Order Management

**Implementation Location:** [script.js](file:///C:/Users/chait/Downloads/FOOD/script.js) (Entire file)

The localStorage API provides client-side data persistence without requiring any server or external API. All data is stored directly in the user's browser and persists between sessions.

#### Loading/Saving Preferences (Lines 15-25):
Save and load dietary restrictions between sessions using `localStorage.setItem()` and `localStorage.getItem()`

```javascript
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
```

#### Loading/Saving Favorites (Lines 27-50):
Remember favorite menu items across sessions using `localStorage.setItem()` and `localStorage.getItem()` with JSON serialization

```javascript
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
```

#### Order Storage (Lines 195-207):
Store submitted orders in localStorage using `localStorage.setItem()` and `localStorage.getItem()` with JSON serialization

```javascript
// Save order to localStorage
function saveOrder(order) {
    // Get existing orders or initialize empty array
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Add new order
    orders.push(order);
    
    // Save back to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));
}
```

#### Order Management (Lines 125-193):
Manage current order items in memory and generate receipts

```javascript
// Current order state
let currentOrder = [];

// Add item to order
function addToOrder(item, price) {
    currentOrder.push({item, price});
}

// Generate receipt
function generateReceipt() {
    // Create receipt with all ordered items and total
    // Display formatted receipt to user
}
```

**Key localStorage Methods Used:**
- `localStorage.setItem(key, value)`: Stores data with a specific key
- `localStorage.getItem(key)`: Retrieves data by key
- `JSON.stringify()`: Converts JavaScript objects to JSON strings for storage
- `JSON.parse()`: Converts stored JSON strings back to JavaScript objects

**Data Persistence Benefits:**
- No server required
- No external API dependencies
- Data persists between browser sessions
- Works offline
- Immediate data access without network latency

## How to Use

1. Open [index.html](file:///C:/Users/chait/Downloads/FOOD/index.html) in any modern browser
2. Set your dietary preferences using the dropdown and click "Save Preferences"
3. Mark your favorite menu items by checking the checkboxes
4. Place an order using the order form at the bottom
5. Close and reopen the page to see that your preferences and favorites are preserved

## Technical Requirements

- Modern browser with localStorage support
- No server or external APIs required (all data stored locally in browser)

## File Structure

- [index.html](file:///C:/Users/chait/Downloads/FOOD/index.html): Main HTML structure with tables and forms
- [styles.css](file:///C:/Users/chait/Downloads/FOOD/styles.css): CSS styling with animations and hover effects
- [script.js](file:///C:/Users/chait/Downloads/FOOD/script.js): JavaScript for localStorage functionality

All features are implemented using client-side technologies with no external dependencies or APIs.