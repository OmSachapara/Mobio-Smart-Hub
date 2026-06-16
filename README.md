# MOBIO SMART HUB - Premium Tech Destination

A state-of-the-art e-commerce platform designed for luxury mobile devices. MOBIO SMART HUB combines a stunning, high-performance user interface with intelligent backend systems, AI-powered recommendations, and enterprise-grade security.

## ✨ Key Features

### 🛍️ The Premium Shopping Experience
- **Luxury UI/UX:** Built with React, Tailwind CSS, Framer Motion, and GSAP for buttery-smooth animations and dynamic layouts.
- **Spotlight Search (Cmd+K):** Lightning-fast global search for quick navigation and instant product discovery.
- **Smart Filtering:** Advanced catalog filtering by brand, collection, and real-time inventory tracking.
- **Seamless Checkout:** Razorpay payment integration, optional GST business invoicing, and real-time order creation.

### 🔐 Advanced User Profiles
- **Comprehensive Dashboard:** A centralized hub to track active orders, wishlists, and manage your account.
- **Enterprise Security (2FA):** High-level account security with 2FA toggles and active session device management.
- **Return & Refund Portal:** Automated return workflows with direct backend support ticketing integration.
- **Saved Methods:** Secure local management for shipping addresses, UPI IDs, and saved payment cards.

### 🧠 AI & Intelligent Services
- **AI Chatbot Support:** 24/7 intelligent automated customer service powered by a dedicated Python microservice.
- **Smart Recommendations:** Machine-learning-driven suggestions based on browsing history and preferences.
- **NLP & Visual Search:** Find products naturally using natural language processing or image-based lookups.

## 🏗️ Architecture & Tech Stack

```text
mobi-smart-hub/
├── frontend/          # React.js + Vite (Tailwind, Framer Motion, React Router)
├── backend/           # Node.js + Express API (MongoDB, Mongoose, JWT)
└── ai-service/        # Python Flask Microservice (scikit-learn, pandas, numpy)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- MongoDB instance (local or Atlas cluster)

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The application will run locally at `http://localhost:5173`

### 2. Backend Setup
```bash
cd backend
npm install
# Create a .env file and add your environment variables (PORT, MONGO_URI, JWT_SECRET, etc.)
npm run dev
```
The API server will run locally at `http://localhost:5000`

### 3. AI Microservice Setup
```bash
cd ai-service
python -m venv venv
# Activate the virtual environment
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

pip install -r requirements.txt
python app.py
```
The AI service will run locally at `http://localhost:8000`

## 🛠️ Integrations
- **Razorpay API** - Secure Payment Gateway Processing
- **MongoDB Atlas** - Cloud Database Architecture
- **Lucide React** - Premium UI Iconography

## 🤝 Contributing
This platform serves as a modern e-commerce showcase. Feel free to explore the codebase or fork the repository for your own use.
