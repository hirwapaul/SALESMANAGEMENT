# SRMS Project

This workspace contains a simple Sales Record Management System (SRMS) for SalesPro Ltd.

## Structure
- `backend-project/` : Node.js + Express backend with MySQL
- `frontend-project/` : React + Vite frontend with Tailwind CSS

## Setup
1. Import `backend-project/db.sql` into your MySQL server.
2. Update database settings in `backend-project/server.js`.
3. Install backend packages:
   ```bash
   cd backend-project
   npm install
   node server.js
   ```
4. Install frontend packages:
   ```bash
   cd ../frontend-project
   npm install
   npm run dev
   ```

## Notes
- Backend runs on port `5000`.
- Frontend uses Axios to access backend APIs.
- There is a simple login/register API and basic CRUD for customers, products, and sales.
- Use the default login once you import the database:
  - Username: `admin`
  - Password: `admin123`
- ERD relationships: Customer 1-N Sale, Product 1-N Sale, Sale stores `customerNumber` and `productCode` as foreign keys.
