# Mess Feedback Backend

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a `.env` file** in the backend folder with:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_email_password
   ```

3. **Run the server:**
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

## Endpoints
- `GET /api/health` — Health check
- (Add more endpoints for feedback, admin, etc.) 