# E-Commerce Order Management System

A full-stack e-commerce order management platform built with **Spring Boot** (backend) and **React.js** (frontend).

## Features

- Product listing and search
- Shopping cart management
- Order placement and tracking
- RESTful API integration
- MySQL database with Hibernate/JPA ORM
- MVC architecture with service-repository pattern

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Java 17, Spring Boot 3, Hibernate (JPA) |
| Frontend   | React.js 18, Axios, React Router  |
| Database   | MySQL 8                           |
| Build Tool | Maven                             |
| API Test   | Postman                           |
| Version Control | Git / GitHub                 |

---

## Project Structure

```
ecommerce-order-management/
├── backend/                    # Spring Boot application
│   ├── src/main/java/com/ecommerce/
│   │   ├── controller/         # REST API controllers
│   │   ├── service/            # Business logic layer
│   │   ├── repository/         # JPA repositories (data layer)
│   │   ├── model/              # Entity classes
│   │   └── config/             # CORS and app configuration
│   └── src/main/resources/
│       └── application.properties
├── frontend/                   # React.js application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page-level components
│   │   ├── context/            # Cart context (global state)
│   │   └── styles/             # CSS stylesheets
│   └── public/
└── README.md
```

---

## Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

---

### Backend Setup

1. **Create MySQL Database**

```sql
CREATE DATABASE ecommerce_db;
```

2. **Configure `application.properties`**

```
backend/src/main/resources/application.properties
```

Update your MySQL username and password.

3. **Run the Spring Boot application**

```bash
cd backend
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

---

## REST API Endpoints

### Products
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/products         | Get all products     |
| GET    | /api/products/{id}    | Get product by ID    |
| POST   | /api/products         | Add new product      |
| PUT    | /api/products/{id}    | Update product       |
| DELETE | /api/products/{id}    | Delete product       |

### Orders
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/orders           | Get all orders       |
| GET    | /api/orders/{id}      | Get order by ID      |
| POST   | /api/orders           | Place new order      |
| PUT    | /api/orders/{id}/status | Update order status |

### Cart
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/cart/{userId}    | Get cart items       |
| POST   | /api/cart             | Add item to cart     |
| DELETE | /api/cart/{id}        | Remove item from cart|

---

## Database Schema

```sql
-- Products table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT,
    product_id BIGINT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Cart table
CREATE TABLE cart (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL,
    product_id BIGINT,
    quantity INT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
);
```

---

## Screenshots

> Run the application and visit `http://localhost:3000` to view the UI.

---

## Author

**Ayush Kumar**  
MCA Student | KIET Group of Institutions, Delhi NCR  
GitHub: [bravoayushkumar-creator](https://github.com/bravoayushkumar-creator)  
LinkedIn: [Ayush Kumar](https://www.linkedin.com/in/ayush-kumar-84270b285/)
