# worknoon-chat-backend

Phase 1 backend foundation for a production-ready realtime eCommerce chat platform.

## Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO

## Features in Phase 1

- Modular Express server setup
- Centralized environment configuration
- Modular MongoDB connection layer
- Socket.IO bootstrap for realtime features
- Security and logging middleware
- Centralized 404 and error handling
- Health endpoint at `GET /api/health`

## Project Structure

```text
worknoon-chat-backend/
|-- src/
|   |-- app.js
|   |-- server.js
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- sockets/
|   `-- utils/
|-- .env.example
|-- .gitignore
|-- package.json
`-- README.md
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Update `MONGO_URI` if your MongoDB instance uses a different connection string.

4. Start the development server:

   ```bash
   npm run dev
   ```

## Health Check

When the server is running, verify the API with:

```bash
curl http://localhost:5000/api/health
```

Expected response shape:

```json
{
  "success": true,
  "message": "Service is healthy",
  "environment": "development",
  "timestamp": "2026-05-22T00:00:00.000Z",
  "uptime": 12.34,
  "database": {
    "status": "disconnected"
  }
}
```

## Notes

- In development, the server can boot even if MongoDB is temporarily unavailable. The health route will show the current database connection state.
- In production, startup should fail fast if the database connection cannot be established.
