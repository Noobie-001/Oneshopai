# Mini User Management

Small full-stack app with:

- `POST /users` to add a user
- `GET /users` to list all users
- React UI for submitting and viewing users

## Run locally

```bash
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

Frontend uses Vite and starts on `http://localhost:5173` by default. If that port is already busy, Vite automatically picks the next available port.

If you see a Vite proxy `ECONNREFUSED` error for `/users`, it usually means the backend did not start on port `4000`. Restart `npm run dev` and check for a backend message about port `4000` already being in use.

Open the app through the Vite URL in your terminal, not by double-clicking `index.html`. The frontend calls the backend at `http://127.0.0.1:4000`.
