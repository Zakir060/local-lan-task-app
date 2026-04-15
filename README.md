# Local LAN Task App

A minimal two-person app for the same local network using:
- React Native (Expo)
- Python FastAPI
- PostgreSQL

This starter project is intentionally simple: a shared task board.
Both people connect to the same backend server over the same Wi-Fi / local network.

## Architecture
- `backend/` -> FastAPI API + SQLAlchemy + PostgreSQL
- `mobile/` -> Expo React Native app

## How it works on the same network
1. Start PostgreSQL on the machine that will act as the server.
2. Start FastAPI on that same machine with host `0.0.0.0`.
3. Find that machine's local IP address, for example `192.168.1.25`.
4. Put that IP into `mobile/src/config.js`.
5. Run the mobile app on both phones while connected to the same Wi-Fi.

---

## Backend setup

### 1. Create PostgreSQL database
Example:
```sql
CREATE DATABASE lan_tasks;
CREATE USER your_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE lan_tasks TO lan_user;
```

### 2. Configure environment
Copy `.env.example` to `.env` and update values.

### 3. Create virtual environment and install
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Linux/macOS
# .venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

### 4. Run API
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Health check:
```bash
http://YOUR_LOCAL_IP:8000/health
```

---

## Mobile setup

### 1. Install dependencies
```bash
cd mobile
npm install
```

### 2. Set backend IP
Edit `src/config.js`:
```js
export const API_BASE_URL = "http://YOUR_LOCAL_IP:8000";
```
Use the actual local IP of the backend machine.

### 3. Start Expo
```bash
npx expo start
```

Open the app on both phones and make sure they are on the same Wi-Fi.

---

## API endpoints
- `GET /health`
- `GET /tasks`
- `POST /tasks`
- `PATCH /tasks/{task_id}`
- `DELETE /tasks/{task_id}`

---

## Suggested next upgrades
- Add usernames / simple PIN login
- Add real-time updates with WebSocket
- Add message/chat screen
- Add file/image upload
- Add role separation
- Add Docker for full backend stack
