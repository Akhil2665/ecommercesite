# Ecom Backend (Node.js + Express) - File-based DB

## Setup

1. Copy files into a directory (e.g. ecom-backend).
2. Run:
   npm install

3. Create `.env` (or copy `.env.example`) and set:
   PORT=4000
   JWT_SECRET=change_this_secret
   JWT_EXPIRES_IN=7d

4. Start the server:
   npm run dev # if you want nodemon
   npm start # otherwise

Server will run at http://localhost:4000

## Endpoints

### Auth

- POST /api/auth/signup
  body: { name, email, password } -> returns { user, token }

- POST /api/auth/login
  body: { email, password } -> returns { user, token }

### Items

- GET /api/items
  Query params: q, category, price_min, price_max, sortBy (price_asc|price_desc), limit, offset
- GET /api/items/:id
- POST /api/items (protected)
  body: { title, description, price, category, image, stock }
- PUT /api/items/:id (protected)
- DELETE /api/items/:id (protected)

### Cart (protected; send Authorization: Bearer <token>)

- GET /api/cart
- POST /api/cart/add
  body: { itemId, quantity }
- DELETE /api/cart/remove/:itemId
- POST /api/cart/clear

## Notes

- This uses a simple JSON file at `db/data.json` for persistence.
- For production or multi-instance use, replace with real DB (Postgres/Mongo/etc.).
