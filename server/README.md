# SmartBudget Backend

Backend API for SmartBudget - AI-Powered Budget Tracker

## 🚀 Features

- **User Authentication** (JWT)
- **Transaction Management** (CRUD operations)
- **Category Management**
- **AI Integration** for smart features:
  - Auto-categorization of transactions
  - Spending pattern analysis
  - Personalized savings suggestions
  - Expense predictions

## 🛠️ Tech Stack

- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT for authentication
- OpenAI API for AI features
- Bcrypt for password hashing

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- OpenAI API Key

## ⚙️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=smartbudget
   JWT_SECRET=your_secret_key
   OPENAI_API_KEY=your_openai_key
   ```

3. **Create PostgreSQL database:**
   ```sql
   CREATE DATABASE smartbudget;
   ```

4. **Start the server:**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Transactions
- `GET /api/transactions` - Get all transactions (with filters)
- `GET /api/transactions/:id` - Get single transaction
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/transactions/summary` - Get financial summary

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### AI Features
- `POST /api/ai/categorize` - Auto-categorize transaction
- `GET /api/ai/analyze` - Analyze spending patterns
- `GET /api/ai/suggestions` - Get savings suggestions
- `GET /api/ai/predict` - Predict future expenses

## 🔐 Authentication

All protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

## 📝 Example Requests

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description": "Groceries at Walmart",
    "amount": 150.50,
    "type": "expense",
    "categoryId": "<category-uuid>",
    "date": "2025-02-05"
  }'
```

### AI Categorization
```bash
curl -X POST http://localhost:5000/api/ai/categorize \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description": "Uber ride to work",
    "amount": 25.50
  }'
```

## 🗄️ Database Schema

### Users
- id (UUID)
- name
- email (unique)
- password (hashed)
- currency

### Categories
- id (UUID)
- name
- type (income/expense)
- color
- icon
- isDefault

### Transactions
- id (UUID)
- description
- amount
- type (income/expense)
- date
- notes
- isRecurring

## 🧪 Testing

You can test the API using:
- Postman
- Thunder Client (VS Code extension)
- cURL commands

## 📦 Project Structure

```
server/
├── config/
│   └── database.js       # Database configuration
├── controllers/          # Request handlers
│   ├── authController.js
│   ├── transactionController.js
│   ├── categoryController.js
│   └── aiController.js
├── middleware/
│   └── auth.js          # JWT authentication
├── models/              # Database models
│   ├── User.js
│   ├── Category.js
│   ├── Transaction.js
│   └── index.js         # Model associations
├── routes/              # API routes
│   ├── auth.js
│   ├── transactions.js
│   ├── categories.js
│   └── ai.js
├── services/
│   └── aiService.js     # OpenAI integration
├── .env.example
├── package.json
├── server.js            # Entry point
└── README.md
```

## 🚨 Important Notes

- Never commit `.env` file
- Change JWT_SECRET in production
- Use strong passwords
- Rate limit AI endpoints in production
- Add validation middleware for production

## 📄 License

MIT

---

Made with 💜 by Isaac Valle Ramos
