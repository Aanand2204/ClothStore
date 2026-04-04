# 🛍️ Luxe E-Commerce Platform

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Groq AI](https://img.shields.io/badge/Groq_AI-F05023?style=for-the-badge&logo=ai&logoColor=white)](https://groq.com/)

A modern, full-stack e-commerce solution designed for performance, scalability, and enhanced user experience. Featuring a robust Python/FastAPI backend, a dynamic React/TypeScript frontend, and an AI-powered shopping assistant.

---

## ✨ Key Features

- **🔐 Secure Authentication**: User registration and login using industry-standard password hashing (passlib/bcrypt).
- **📦 Product Management**: Dynamic product catalog with categories, search, and intuitive filtering.
- **🛒 Shopping Cart**: Persistent cart functionality with real-time updates.
- **📜 Order History**: Complete order tracking and management for users.
- **🤖 AI Chatbot Assistant**: Intelligent shopping assistant powered by **Groq AI** to help users find products and answer queries.
- **🛠️ Admin Dashboard**: Centralized control for managing products, uploads, and store settings.
- **🖼️ Static Asset Serving**: Built-in support for serving product images and optimized frontend builds.

---

## 🛠️ Technology Stack

### Frontend
- **React 18** (Vite-powered for lightning-fast HMR)
- **TypeScript** (Type-safe development)
- **Tailwind CSS** (Modern utility-first styling)
- **React Router** (Client-side routing)

### Backend
- **FastAPI** (High-performance Python web framework)
- **MongoDB Atlas** (Cloud-hosted NoSQL database)
- **Groq API** (Advanced LLM for the AI assistant)
- **Uvicorn** (Lightning-fast ASGI server)

### DevOps & Deployment
- **Docker**: Containerized environment for consistent deployment.
- **Environment Aware**: Automatic switching between production and development modes.

---

## 🚀 Quick Start (Development)

The project includes a convenient root `main.py` that handles everything:

1. **Clone & Setup Environment**
   - Create a `.env` file in the root based on `.env.example` (if provided).
   - Ensure you have **Node.js 18+** and **Python 3.8+** installed.

2. **Run Everything with One Command**
   ```bash
   python main.py
   ```
   *This script will:*
   - Start the Vite development server in the background.
   - Initialize the FastAPI backend.
   - Automatically open your browser to `http://localhost:5173`.

---

## 🏗️ Detailed Installation

### Manual Backend Setup
```bash
# Navigate to root
# Create virtual environment
python -m venv venv
# Activate (Windows)
venv\Scripts\activate
# Install deps
pip install -r requirements.txt
# Run server
python main.py
```

### Manual Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

---

## 🐳 Docker Support

Run the entire stack using Docker:

```bash
docker build -t luxury-ecommerce .
docker run -p 8080:8080 -e PRODUCTION=true luxury-ecommerce
```

---

## 📂 Project Structure

```text
ECOMMERCE-STOREE/
├── Frontend/           # React/Vite project directory
│   ├── src/            # Components, pages, and logic
│   └── dist/           # Built files for production
├── backend/            # FastAPI application logic
│   ├── routes/         # API endpoints (Auth, Products, etc.)
│   ├── models.py       # MongoDB data models
│   └── config.py       # APP & CORS configuration
├── main.py             # Root entry point (Dev & Prod)
├── Dockerfile          # Container configuration
└── uploads/            # Static product image storage
```

---

## 📖 API Documentation

The backend provides a fully interactive Swagger UI:
- **Swagger UI**: `http://localhost:8080/docs`
- **ReDoc**: `http://localhost:8080/redoc`

### Primary Endpoints
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Create a new user account |
| `/api/auth/login` | `POST` | Authenticate user |
| `/api/products` | `GET` | Retrieve product list |
| `/api/cart` | `POST` | Add item to cart |
| `/api/orders` | `GET` | View order history |
| `/api/chatbot` | `POST` | Interact with AI assistant |

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` for more information.
