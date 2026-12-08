# PulseWorks Student Frontend

## Run the application

Start the Express backend from the repository root. Configure the backend `.env`
with `MONGO_URI`, `JWT_SECRET`, `PORT` (defaults to `5000`), and optionally
`FRONTEND_URL` (defaults to `http://localhost:5173`). Start it with:

```sh
npm install
npm run dev
```

In another terminal, run the frontend:

```sh
npm install
npm run dev
```

The frontend API client defaults to `http://localhost:5000/api/v1`. To use a
different backend address, set `VITE_API_URL` to the full API base URL, including
`/api/v1`. The frontend and backend must use the matching origin configured by
`FRONTEND_URL` because authentication uses an HTTP-only cookie.
