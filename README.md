Minimal full-stack example with a Node.js backend and a React frontend.

## Contents

- backend/ — Node.js API and database connection
- frontend/ — React single-page app
- .gitignore — excluded files

## Prerequisites

- Node.js (v14+)
- npm or yarn

## Quick start

1. Install and run the backend
   - cd backend
   - npm install
   - Create a `.env` file (see Environment)
   - npm start

2. Install and run the frontend
   - cd frontend
   - npm install
   - Create a `.env` file if needed
   - npm start

The frontend runs in development mode (default: http://localhost:3000). The backend typically runs on a configurable port (e.g. http://localhost:5000).

## Environment

Create `backend/.env` with values required by `db.js` and `server.js`. Common variables:
- PORT=5000
- DATABASE_URL=<your-database-connection-string>
- Any API/payment keys required by the checkout flow

Create `frontend/.env` for any client-side config (e.g. public API keys). Do not commit `.env` files.

## Scripts

- backend: `npm start` (runs the API server)
- frontend: `npm start` (runs the React dev server), `npm run build` (produces production assets)

Refer to each package.json for exact scripts.

## Project structure (high level)

- backend/
  - server.js — entry point for API
  - db.js — database connection
- frontend/
  - public/ — static files
  - src/
    - App.js, index.js — app entry
    - components/ — UI components (Cart, CheckoutForm, Header, ProductList, ReceiptModal)

## Notes

- Keep sensitive keys out of source control.
- Adjust ports or proxy settings if running both servers locally.

## Contributing

- Fork, create a feature branch, open a pull request.
- Keep changes focused and tests passing.

## License

Specify a license for the project (e.g., MIT) in LICENSE file.