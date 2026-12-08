# EduVault

EduVault uses npm workspaces for the React frontend in `FrontEnd/` and the
Express API in `BackEnd/`. Run the following commands from this directory.

## Project structure

- `FrontEnd/src/` contains React pages, components, and the API client.
- `BackEnd/app.js` configures Express routes and serves the frontend build.
- `BackEnd/index.js` loads configuration and starts the API once MongoDB is ready.
- `BackEnd/server/` contains routes, controllers, models, middleware, and database setup.

## Local development

Use Node.js 22.12 or newer (Node.js 20.19 also works), npm, and a MongoDB instance.

1. Run `npm ci` to install both workspaces.
2. Copy `BackEnd/.env.example` to `BackEnd/.env`. Set `JWTKEY` to a signing
   secret. The example uses the local `eduvault` database and binds the API to
   loopback. Set `PRIVATEKEY` for ImageKit uploads and `NODEMAILERPASS` for email.
3. Run `npm run dev` and open the Vite URL printed in the terminal, usually
   http://localhost:5173. Vite forwards requests under `/apis` and `/user` to
   Express using the `PORT` in `BackEnd/.env` (5000 by default).

Run `npm run lint` to check the frontend.

## Production

```sh
npm ci
npm run build
npm start
```

Open http://localhost:5000, or the address and port configured for your server.
Express serves the built frontend, handles direct links to React pages, and
handles API requests on the same origin. Set the backend environment variables
through the host or `BackEnd/.env`.
