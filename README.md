# Full-Stack Inventory Management System

A clean, modern, and professional full-stack Inventory Management System built as a technical internship assignment. This application features a React.js client interface that communicates with a Node.js + Express.js backend API and stores products in a MongoDB database.

---

## Tech Stack

* **Frontend**: React.js (built with Vite for fast HMR)
* **Backend**: Node.js + Express.js
* **Database**: MongoDB (Mongoose ODM)
* **Styling**: Vanilla CSS (Premium dashboard design with smooth transitions and glassmorphism elements)
* **HTTP Client**: Axios
* **Icons**: Lucide React

---

## Key Features

1. **Dashboard Summary Cards**:
   * Displays the **Total Products** count in the inventory.
   * Displays the **Total Categories** dynamically calculated from unique categories.
   * Displays the count of **Low Stock Products** where `quantity <= minStock`.
2. **Product List Table**:
   * Renders the product details: Name, Category, Price, Quantity, Min Stock, Status badge, and Creation Date.
   * Identifies low stock items and highlights the table rows in warm warning tones.
   * Dynamically formats prices in INR (₹) currency and dates.
3. **Add Product Form**:
   * Opens in a slide-up modal.
   * Prompts input fields: Name, Category, Price, Quantity, and Minimum Stock.
   * Implements complete validation checks (e.g. price cannot be negative, quantities must be integers).
4. **Search Functionality**:
   * Instantly search products by name on user keypress (with a 300ms debounce to prevent API flooding).
5. **Category Filter**:
   * A dropdown filter showing unique categories. Select one to display only that category.
6. **Update Product**:
   * Pre-fills all forms with the selected product's existing values inside the modal.
   * Submits updates to the database, refreshing the interface immediately.
7. **Delete Product**:
   * Fully-integrated delete confirmation modal to prevent accidental deletions.
8. **Toast Notifications**:
   * Displays floating success and error banners in the bottom-right corner when adding, editing, or deleting items.

---

## Project Structure

```
inventory-management-system/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── controllers/
│   │   └── productController.js  # CRUD controller functions
│   ├── models/
│   │   └── Product.js            # Mongoose Product Schema
│   ├── routes/
│   │   └── productRoutes.js      # Express API endpoints routing
│   ├── .env                      # Configuration file (ignored in git)
│   ├── package.json              # Backend script & dependencies
│   ├── seed.js                   # Populates MongoDB with sample items
│   └── server.js                 # Main server file
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── DashboardSummary.jsx # Stats cards
    │   │   ├── Filters.jsx          # Search and dropdown
    │   │   ├── ProductForm.jsx      # Modal form (Add & Edit)
    │   │   └── ProductTable.jsx     # Tabular product display
    │   ├── services/
    │   │   └── api.js               # Axios calls to backend
    │   ├── App.css
    │   ├── App.jsx                  # State coordination & layout
    │   ├── index.css                # Global design system styling
    │   └── main.jsx                 # Client entry point
    ├── index.html
    ├── package.json                 # Frontend scripts & dependencies
    └── vite.config.js               # Vite config (port 3000)
```

---

## Installation & Setup

Make sure you have [Node.js](https://nodejs.org/) (v16+) and [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally.

### 1. Clone or Copy the Repository
Navigate to the root directory `inventory-management-system/`.

### 2. Setup the Backend
1. Go into the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the `.env` file (one has already been created for you). It should contain:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/inventory_db
   ```
4. **Seed Sample Data**: Run the seed script to populate initial sample products into MongoDB:
   ```bash
   npm run seed
   ```
5. **Start the Backend Server**:
   ```bash
   npm run dev
   ```
   *The backend server will spin up on `http://localhost:5000` with hot reloading enabled (Nodemon).*

### 3. Setup the Frontend
1. Open a new terminal window/tab and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Start the Frontend Server**:
   ```bash
   npm run dev
   ```
   *The frontend dev server will launch at `http://localhost:3000` and automatically open in your default web browser.*

---

## API Endpoints Reference

All endpoints are prefixed with `/api/products` (e.g. `http://localhost:5000/api/products`).

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve all products | `search` (name query), `category` (category query) |
| **GET** | `/low-stock` | Retrieve products where `quantity <= minStock` | None |
| **POST** | `/` | Create a new product | None (requires JSON body) |
| **PUT** | `/:id` | Update an existing product | None (requires JSON body) |
| **DELETE**| `/:id` | Remove a product from the database | None |

---

## Product Schema Definition

The MongoDB documents conform to the following schema structure:

| Field Name | Data Type | Validation Rules |
| :--- | :--- | :--- |
| **id** | String | Auto-generated by MongoDB, converted virtual key |
| **name** | String | Required, trimmed |
| **category**| String | Required, trimmed |
| **price** | Number | Required, minimum `0` |
| **quantity**| Number | Required, integer, minimum `0` |
| **minStock**| Number | Required, integer, minimum `0`, default `5` |
| **createdAt**| Date | Defaults to `Date.now` |

---

## Future Improvements

If you are looking to expand this project further (e.g., to earn extra points in your internship review), here are some recommended enhancements:

1. **User Authentication**: Secure the dashboard using JSON Web Tokens (JWT) for user registration, login, and access levels (Admin vs. Viewer).
2. **Export to CSV/Excel**: Add a button on the control panel allowing managers to export current product listings or low-stock reports.
3. **Detailed Log/Audit Trail**: Store a historical audit log recording whenever an item is added, updated, or deleted.
4. **Pagination**: Implement server-side pagination to handle thousands of inventory products without performance lag.
5. **Dark Mode toggle**: Let users select their preferred UI layout theme.
