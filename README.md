# Foodpanda+ — Unified Platform for Food Delivery, Pickup, and Table Reservation

A complete frontend website built with HTML, CSS, and JavaScript for an HCI semester course project. This platform combines food delivery, pickup orders, and table reservations in one unified experience.

## 🎨 Design Features

- **Color Scheme**: Foodpanda-inspired pink aesthetic (#FF2B85 primary, #FFFFFF background, #333333 text)
- **Typography**: Poppins and Inter fonts for modern, friendly UI
- **Components**: Rounded cards, smooth icons, micro-animations
- **Responsive**: Mobile-first design for customer app, desktop-optimized for restaurant dashboard

## 📱 Customer Mobile App Features

### Screens Included:

1. **Splash Screen** - Animated panda icon with loading animation
2. **Intro Slides** - Three slides introducing Delivery, Pickup, and Reservation features
3. **Login/Signup** - Email, phone, and Google login options
4. **Home Screen** - 
   - Search bar
   - Navigation tabs (Delivery 🏍️, Pickup 📦, Reservation 🍽️)
   - Featured restaurants
   - Reservation-ready spots
   - Popular cuisines
5. **Restaurant Detail Page** - 
   - Menu items with add to cart
   - Reviews section
   - Restaurant info
   - Reservation form (when in reservation mode)
6. **Checkout Screen** - 
   - Delivery address input
   - Order summary with price breakdown
   - Payment methods (Credit Card, Easypaisa, COD)
7. **Orders Screen** - View order history with status badges
8. **Reservations Screen** - Manage table reservations
9. **Profile Screen** - User settings, saved addresses, dark mode toggle

## 💻 Restaurant Dashboard Features

### Screens Included:

1. **Restaurant Login** - Secure login for restaurant owners
2. **Dashboard Overview** - 
   - KPI cards (Today's Orders, Active Pickups, Upcoming Reservations, Revenue)
   - Sales charts
   - Recent notifications
3. **Reservations Management** - 
   - Calendar/list view of reservations
   - Filter by date and status
   - Confirm/Modify/Cancel actions
4. **Orders Management** - 
   - Separate tabs for Delivery and Pickup orders
   - Live order status tracking
   - Mark orders as ready/delivered
5. **Menu Management** - CRUD interface for menu items
6. **Analytics & Reports** - 
   - Top selling items
   - Busiest reservation times
   - Export as PDF/CSV
7. **Settings** - 
   - Restaurant profile management
   - Service options (Delivery/Pickup/Reservation toggles)
   - Opening hours

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The app runs entirely client-side

### Usage

#### Customer App Flow:

1. **Start**: The app begins with a splash screen, then shows intro slides
2. **Login**: Click "Skip" or wait for slides to finish, then login/signup
3. **Browse**: Use the navigation tabs to switch between Delivery, Pickup, and Reservation modes
4. **Order**: 
   - Click on a restaurant
   - Add items to cart
   - Proceed to checkout
   - Place order
5. **Reserve**: 
   - Switch to Reservation mode
   - Select a restaurant
   - Fill reservation form
   - Confirm booking

#### Restaurant Dashboard Flow:

1. **Login**: Click "Restaurant Owner? Login to Dashboard" on customer login screen
2. **Navigate**: Use sidebar to access different sections
3. **Manage**: Handle orders, reservations, menu, and view analytics

## 🎯 Key Features

- **Single Page Application**: Smooth transitions between screens without page reloads
- **Local Storage**: Orders, reservations, and cart persist across sessions
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Micro-animations**: Smooth transitions and hover effects
- **Status Tracking**: Real-time order status updates
- **QR Code Integration**: Ready for reservation QR codes (simulated)

## 📂 File Structure

```
hci/
├── index.html      # Main HTML file with all screens
├── styles.css      # All styling and animations
├── script.js       # JavaScript logic and interactivity
└── README.md       # This file
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #FF2B85;
    --primary-dark: #E0206F;
    --background: #FFFFFF;
    --text-primary: #333333;
    /* ... */
}
```

### Adding Restaurants/Menu Items

Edit the `restaurants` array in `script.js`:

```javascript
const restaurants = [
    {
        id: 1,
        name: "Your Restaurant",
        cuisine: "Cuisine Type",
        rating: 4.5,
        deliveryTime: "30-40 min",
        image: "image-url",
        menu: [/* menu items */]
    }
];
```

## 🔄 Data Persistence

The app uses browser `localStorage` to save:
- Shopping cart
- Order history
- Reservations

Data persists across browser sessions.

## 🎓 HCI Project Notes

This project demonstrates:

- **User-Centered Design**: Intuitive navigation and clear information hierarchy
- **Consistency**: Unified design language across all screens
- **Feedback**: Visual feedback for user actions (animations, notifications)
- **Error Prevention**: Form validation and confirmation dialogs
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚧 Future Enhancements

Potential additions for a full production app:

- Backend API integration
- Real payment processing
- Push notifications
- Real-time order tracking
- User authentication system
- Image upload for menu items
- Advanced analytics dashboard
- Multi-language support

## 📝 Notes

- All data is stored locally in the browser
- Images use placeholder URLs - replace with actual restaurant images
- Payment processing is simulated
- QR codes are generated as text (implement actual QR library for production)

## 👨‍💻 Development

Built with:
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks, pure JS for maximum compatibility

## 📄 License

This project is created for educational purposes as part of an HCI course.

---

**Enjoy exploring Foodpanda+! 🐼🍔🍕🍽️**

