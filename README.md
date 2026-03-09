#  PageTurner — Bookstore Frontend

React frontend for the Online Bookstore MERN app. Beginner-friendly, fully responsive.

---

##  Quick Start

```bash
npm install
# Make sure your backend is running on port 5000
npm start
```

App opens at http://localhost:3000

---

##  Project Structure

```
src/
├── App.js                     # Routes & providers
├── index.js                   # Entry point
├── index.css                  # Global styles & design tokens
│
├── context/
│   ├── AuthContext.js         # Login state (user, token, role)
│   └── CartContext.js         # Cart state (items, add/remove)
│
├── services/
│   └── api.js                 # All API calls (axios)
│
├── components/
│   ├── common/
│   │   ├── Navbar.js/.css     # Responsive navbar
│   │   ├── Footer.js/.css     # Footer
│   │   └── ProtectedRoute.js  # Auth guard for routes
│   └── user/
│       └── BookCard.js/.css   # Reusable book card
│
└── pages/
    ├── Home.js/.css            # Landing page
    ├── Books.js/.css           # Browse catalog (search/filter/paginate)
    ├── BookDetail.js/.css      # Single book + add to cart
    ├── Login.js                # User login
    ├── Register.js             # User registration
    ├── AdminLogin.js           # Admin login
    ├── Cart.js/.css            # Cart + checkout
    ├── Orders.js/.css          # Order history
    ├── OrderDetail.js          # Single order with progress tracker
    └── admin/
        ├── AdminDashboard.js   # Stats, low-stock alerts, recent orders
        ├── AdminBooks.js       # Books table + delete
        ├── AdminBookForm.js    # Add / edit book with image upload
        ├── AdminOrders.js      # All orders with status update
        └── Admin.css           # Shared admin styles
```

---

##  Roles & Access

| Role  | Can Access                                          |
|-------|-----------------------------------------------------|
| Guest | Home, Browse, Book Detail, Login, Register          |
| User  | + Cart, Checkout, Order History                     |
| Admin | + Dashboard, Book CRUD, Order Management            |

---

##  Features

- **Responsive** — works on mobile, tablet, desktop
- **JWT Auth** — separate user and admin flows
- **Cart** — real-time updates, qty control, checkout with address
- **Search & Filter** — by title/author, genre, price range, sort
- **Order Tracking** — visual progress steps (Pending → Delivered)
- **Admin Dashboard** — live stats, low-stock alerts, revenue
- **Image Upload** — Cloudinary integration for book covers
- **Toast Notifications** — success/error feedback on all actions

---

##  Environment

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Change this to your deployed backend URL for production.
