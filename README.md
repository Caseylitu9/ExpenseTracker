# Expense Tracker — React + Vite + Tailwind + Express + MongoDB Atlas

## Prerequisites
- Node.js 18+ and npm
- A MongoDB Atlas cluster + database user

## 1) Configure MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/atlas
2. Create a database user (username + password)
3. Network Access → Add IP Address → `0.0.0.0/0` (for testing) or your IP
4. Get the connection string, e.g.
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expenseTracker?retryWrites=true&w=majority
   ```

## 2) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# edit .env and paste your Atlas connection string into MONGO_URI
npm start
```
The backend starts on **http://localhost:5000**

## 3) Frontend Setup
```bash
cd ../frontend
npm install
# (Optional) edit .env to point VITE_API_URL to your backend
npm run dev
```
Open http://localhost:5173

## API
- `GET /api/expenses` → list
- `POST /api/expenses` → create `{ title, amount, date?, note? }`
- `DELETE /api/expenses/:id` → remove

## Notes
- Backend uses ES Modules (`type: "module"`)
- Tailwind is preconfigured in the frontend
- Change currency display in `src/App.jsx` (`currency()` function)
