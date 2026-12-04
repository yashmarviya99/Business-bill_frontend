<div align="center">

  <img src="./image.webp" alt="Business Bill" width="100%" />

  <h1>Business Bill</h1>

  <p><strong>Business Billing · Inventory · Accounting Management</strong></p>

  <p>
    A business management application for billing, inventory, accounts, transactions and financial reports.
  </p>

  <p>
    <a href="#key-modules">Features</a> ·
    <a href="#installation-and-local-setup">Installation</a> ·
    <a href="#deploy-the-frontend-to-vercel">Deployment</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white" alt="Node.js backend" />
    <img src="https://img.shields.io/badge/Express.js-API-000000?logo=express&logoColor=white" alt="Express API" />
    <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  </p>

</div>
---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Modules](#key-modules)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Application Architecture](#application-architecture)
- [Prerequisites](#prerequisites)
- [Installation and Local Setup](#installation-and-local-setup)
- [Environment Variables](#environment-variables)
- [Run the Application](#run-the-application)
- [Available Scripts](#available-scripts)
- [API and Backend Integration](#api-and-backend-integration)
- [MongoDB Atlas Configuration](#mongodb-atlas-configuration)
- [Deploy the Frontend to Vercel](#deploy-the-frontend-to-vercel)
- [Deploy the Backend](#deploy-the-backend)
- [Production Configuration Checklist](#production-configuration-checklist)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)
- [Contributing](#contributing)

---

## About the Project

**Business Bill** is a web-based billing, inventory, and accounting management application. Its frontend is built with React and Vite and communicates with a backend through HTTP API requests.

The application is organized around business operations such as maintaining customer and supplier accounts, managing products, recording sales and purchases, tracking cash and bank transactions, and viewing accounting and stock reports.

The frontend also supports company and financial-year selection. API requests can include the currently selected company, branch, and financial year so that the backend can process data in the correct business context.

> **Repository scope:** The supplied source archive contains the React frontend. It does not include the Node.js/Express backend source code or MongoDB server configuration. Backend deployment and database setup therefore require the corresponding backend project and its own environment variables.

## Key Modules

The following modules and routes are present in the supplied frontend source.

### 1. Authentication and account access

- Login and registration screens.
- Forgot-password screen.
- Payment-related screens.
- Admin login/registration endpoint handling in the API client.
- Access-token handling and refresh-token request flow.

Authentication and authorization must ultimately be validated by the backend. The frontend's route layout should not be treated as a security boundary.

### 2. Company and financial-year management

- Company selection and company creation entry points.
- Change-company modal.
- Financial-year selection modal.
- Active company, branch, and financial-year context attached to API requests when available.

### 3. Dashboard

- Main dashboard page for accessing business information and application modules.

### 4. Account management

- Account creation and editing.
- Account master list.
- Customer list and supplier list views.

### 5. Product and inventory management

- Product creation and editing.
- Product listing.
- Stock reports.
- Product details, product expense, and product profit report views.

### 6. Transactions and billing

The transaction pages support the following transaction categories in the frontend:

- Sales
- Purchases
- Sales returns
- Purchase returns
- Delivery challans
- Quotations

There are corresponding entry and list routes. An invoice preview modal is also included in the source.

### 7. Cash, bank, and journal books

- Cash book.
- Bank book.
- Journal book.
- Other transaction views for expenses, sales, and savings.

### 8. Employee management

- Job-in records.
- Job-out records.
- Employee details.

### 9. Accounting and financial reports

- Ledger summary.
- Ledger details.
- Trial balance.
- Balance sheet.

### 10. Administration and settings

- Admin panel.
- Admin payment management.
- Invoice settings.
- Access-control settings.
- Payment and company-related modal components.

> The list above describes the pages and components found in the supplied frontend. Actual business rules, calculations, persistence, permissions, and report accuracy depend on the connected backend implementation.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite 8 | Frontend development server and production bundler |
| React Router 7 | Client-side navigation and page routing |
| Redux Toolkit | Application state management |
| React Redux | Connecting React components to Redux state |
| Axios | HTTP requests to the backend API |
| Tailwind CSS 4 | Utility-first styling |
| Lucide React | Interface icons |
| Recharts | Charts and data visualizations |
| Leaflet | Map-related UI functionality |
| React Hook Form | Form state management |
| Zod | Schema validation |
| date-fns | Date utilities |
| React Hot Toast | Toast notifications |
| Node.js and Express | Expected backend runtime/framework (backend source not included in this archive) |
| MongoDB Atlas | Cloud database service for the backend (requires backend configuration) |

## Project Structure

The supplied archive has a `frontend/` application directory. Its main source structure is:

```text
business-bill/
├── README.md
├── image.webp
└── frontend/
    ├── public/
    │   ├── business-bill-logo.png
    │   ├── favicon.png
    │   ├── nav-logo.png
    │   ├── icons/
    │   └── images/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── ChangeCompanyModal.jsx
    │   │   │   ├── PaymentModal.jsx
    │   │   │   └── SetFinancialYearModal.jsx
    │   │   └── invoice/
    │   │       └── InvoicePreviewModal.jsx
    │   ├── layouts/
    │   │   ├── DashboardLayout.jsx
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── admin/
    │   │   ├── auth/
    │   │   ├── company/
    │   │   ├── dashboard/
    │   │   ├── financial/
    │   │   ├── ledger/
    │   │   ├── master/
    │   │   ├── settings/
    │   │   ├── stock/
    │   │   └── transactions/
    │   ├── redux/
    │   │   ├── slices/
    │   │   └── store.js
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── apiClient.js
    │   │   ├── apiResponse.js
    │   │   ├── authApi.js
    │   │   ├── healthApi.js
    │   │   ├── paymentApi.js
    │   │   └── index.js
    │   ├── utils/
    │   │   ├── currency.js
    │   │   ├── date.js
    │   │   └── gst.js
    │   ├── App.jsx
    │   ├── AppRoutes.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

The archive also contains generated `dist/` output and `node_modules/`. These are build/dependency artifacts, not source folders that should normally be committed. Install dependencies from `package-lock.json` instead.

## Application Architecture

At a high level, the browser loads the React application, React Router selects the page, and page/service modules send HTTP requests to the configured backend API.

```text
User's browser
     |
     v
React 19 + Vite frontend
     |
     +--> React Router (pages and layouts)
     +--> Redux Toolkit (application state)
     +--> Service modules / Axios
                 |
                 | HTTPS requests (/api/...)
                 v
          Node.js + Express backend
                 |
                 v
             MongoDB Atlas
```

The frontend API clients use `VITE_API_BASE_URL` as their base URL, with `http://localhost:5000/api` as the fallback. The service API client also reads the access token and active business context from browser storage and attaches applicable values to requests.

The service client uses:

- `Authorization: Bearer <token>` when an access token is stored.
- `x-company-id` when an active company is selected.
- `companyId`, `branchId`, and `financialYearId` on applicable GET parameters or object request bodies.
- `withCredentials: true` to allow credentialed cross-origin requests where the backend and browser permit them.
- A 30-second request timeout.
- A refresh request to `/auth/refresh` after eligible 401 responses.

The backend must implement compatible routes, token behavior, request headers, CORS policy, and response formats. Confirm these contracts against the backend source before production deployment.

## Prerequisites

Install the following software before starting development:

1. **Node.js** — use a current supported LTS release compatible with the installed Vite version.
2. **npm** — included with Node.js.
3. **Git** — optional, but recommended for source control and Vercel deployment.
4. **Backend API** — the frontend needs a reachable backend for real application data and authentication.
5. **MongoDB Atlas** — required by the backend if that backend is configured to use Atlas; the browser frontend must never connect directly to the database.

Check your local versions:

```bash
node --version
npm --version
```

### Quick start

```bash
cd frontend
npm install
```

Create `frontend/.env` and set your backend API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Then start the development server:

```bash
npm run dev
```

> The frontend can start independently, but features that read or save business data require the separate backend API to be running.

## Installation and Local Setup

### 1. Get the project

Clone your repository or extract the project archive. The expected layout is a project root containing the `frontend/` folder, `README.md`, and `image.webp`.

```bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>
```

If you downloaded a ZIP, extract it and open the extracted project directory in your terminal.

### 2. Open the frontend directory

```bash
cd frontend
```

### 3. Install dependencies

```bash
npm install
```

For reproducible installs in CI or deployment environments, use:

```bash
npm ci
```

### 4. Configure the API URL

Create or edit `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Replace the value with the URL of your running backend API. Do not add quotes unless they are part of the value. Restart the Vite development server after changing environment variables.

### 5. Start the backend separately

Start the Node.js/Express backend using the instructions in its own repository. The provided frontend archive does not contain backend scripts, server entry points, or backend environment variable definitions, so backend start commands must come from that project.

## Environment Variables

### Frontend variables

| Variable | Required | Description | Example |
|---|---|---|---|
| `VITE_API_BASE_URL` | Yes for a non-default API | Base URL used by frontend API clients | `http://localhost:5000/api` |

Vite exposes variables prefixed with `VITE_` to browser-side code. **Never put database passwords, private API keys, JWT signing secrets, or other server secrets in a `VITE_` variable.**

### Backend variables

The backend source was not part of the supplied archive, so its exact variable names cannot be confirmed here. A typical Express + MongoDB backend may need settings for:

- MongoDB connection URI.
- Server port.
- Access-token and refresh-token signing secrets.
- Allowed frontend origin(s) for CORS.
- Cookie security, domain, and same-site settings.
- Payment provider credentials, if payment functionality is enabled.

Use the actual names and required values documented by your backend project. Keep its `.env` file on the server and out of Git.

## Run the Application

From the `frontend/` directory:

```bash
npm run dev
```

Vite prints a local development URL in the terminal (commonly `http://localhost:5173`). Open that URL in your browser.

The frontend can render its interface without a live API in some areas, but login, business data, transactions, and reports require a compatible backend.

## Available Scripts

Run these commands from `frontend/`:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally for preview |
| `npm run lint` | Runs ESLint against the frontend project |

To test the production build locally:

```bash
npm run build
npm run preview
```

## API and Backend Integration

The frontend uses Axios clients in `src/services/`. The primary service client is configured with the API base URL, credentials, request headers, and response handling.

### Local API example

If the backend listens on port `5000` and mounts its API at `/api`, configure:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

The resulting API requests are sent to that base URL plus the service endpoint path.

### Production API example

If the backend is deployed at `https://api.example.com` and exposes routes under `/api`, configure the Vercel frontend environment variable as:

```env
VITE_API_BASE_URL=https://api.example.com/api
```

Replace the example hostname with your real backend domain.

### CORS and cookies

When frontend and backend use different domains, configure the backend CORS policy to allow the exact deployed frontend origin. Since the frontend sets `withCredentials: true`, the backend must use credentialed CORS responses and must not combine credentialed requests with a wildcard `Access-Control-Allow-Origin: *`.

If refresh tokens are stored in cookies, configure cookie `Secure`, `SameSite`, and domain attributes to match your production domain arrangement. Cross-site cookies generally require `Secure` and `SameSite=None`; test the exact browser and domain setup. Use HTTPS in production.

## MongoDB Atlas Configuration

MongoDB Atlas is configured by the **backend**, not by this React frontend. Do not connect to Atlas directly from browser code.

General backend setup:

1. Create a MongoDB Atlas project and cluster.
2. Create a database user with a strong password and only the permissions the application needs.
3. Configure Atlas Network Access to allow connections from the backend hosting provider. Prefer a restricted IP range or the provider's documented outbound IP configuration rather than opening access broadly.
4. Copy the Atlas connection string from the cluster's Connect workflow.
5. Add the connection string to the backend's private environment configuration using the variable name expected by that backend.
6. Replace the username, password, and database name placeholders in the URI. URL-encode special characters in credentials where required.
7. Deploy/restart the backend and verify its database connection using backend logs or a health endpoint.

A connection string commonly has this shape (example only):

```env
MONGODB_URI=mongodb+srv://<DB_USER>:<DB_PASSWORD>@<CLUSTER_HOST>/<DATABASE_NAME>?retryWrites=true&w=majority
```

`MONGODB_URI` is a conventional example name, **not a confirmed variable name from the supplied frontend**. Check the backend project for its actual configuration key. Never commit the real connection string or expose it through a `VITE_` variable.

## Deploy the Frontend to Vercel

The frontend is a Vite application. Deploy the `frontend/` directory as its own Vercel project, while deploying the backend separately to a Node-compatible hosting service.

### Option A — Deploy using the Vercel dashboard

1. Push the project to a Git provider supported by Vercel (for example, GitHub).
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the repository.
4. Set **Root Directory** to `frontend`.
5. Select the Vite framework preset if it is not detected automatically.
6. Confirm the build settings:

   | Setting | Value |
   |---|---|
   | Root Directory | `frontend` |
   | Install Command | `npm install` (or the platform's lockfile-based default) |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |

7. Add the production environment variable:

   ```env
   VITE_API_BASE_URL=https://YOUR_BACKEND_DOMAIN/api
   ```

8. Replace the example URL with your deployed backend API URL.
9. Click **Deploy** and wait for the build to finish.
10. Open the deployment URL and test login, navigation, API requests, and page refreshes.

### Option B — Deploy using the Vercel CLI

Install/use the Vercel CLI, then from the repository root:

```bash
npm install --global vercel
cd frontend
vercel
```

Follow the prompts to link or create the Vercel project. Configure the production environment variable in the Vercel project settings (or with the CLI), then deploy:

```bash
vercel --prod
```

### Client-side routing on Vercel

This app uses React Router. If direct navigation or refreshing a nested route returns a 404, add `frontend/vercel.json` with a rewrite to the Vite entry point:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This lets the client-side router handle application paths. Add this only if the platform's default routing does not already provide the required SPA fallback.

## Deploy the Backend

The backend is not included in the supplied frontend archive. Deploy it as a separate service using its own repository and deployment instructions.

At a minimum, the backend deployment must:

1. Run the Node.js/Express server and expose its API routes over HTTPS.
2. Connect to MongoDB Atlas using a private server-side environment variable.
3. Allow requests from the exact Vercel frontend origin using an appropriate CORS configuration.
4. Implement the API paths and response formats expected by the frontend.
5. Support the authentication and refresh flow expected by `src/services/api.js` if that flow is enabled.
6. Handle company, branch, and financial-year context consistently with the frontend request headers and parameters.
7. Provide an appropriate health endpoint if the project uses one.
8. Log errors safely without exposing credentials, tokens, or sensitive business information.

After deploying the backend, update `VITE_API_BASE_URL` in Vercel to the backend's public API base URL and redeploy the frontend. Vite environment variables are embedded during the build, so changing the Vercel variable requires a new deployment to update the client bundle.

## Production Configuration Checklist

Before sharing the production URL, verify each item:

- [ ] Frontend builds successfully with `npm run build`.
- [ ] Vercel root directory is set to `frontend`.
- [ ] Vercel output directory is `dist`.
- [ ] `VITE_API_BASE_URL` points to the production backend API.
- [ ] Backend is deployed and reachable over HTTPS.
- [ ] Backend connects successfully to MongoDB Atlas.
- [ ] Atlas network access is restricted to the backend's required network path.
- [ ] Backend CORS allows the deployed frontend origin.
- [ ] Credentialed requests and refresh-token cookies work in the production domain setup, if used.
- [ ] Authentication, company selection, and financial-year selection work.
- [ ] Sales, purchases, returns, and other required transaction workflows are tested.
- [ ] Reports and inventory values are verified against expected business data.
- [ ] Nested React Router URLs load after a direct visit or browser refresh.
- [ ] No secrets or production credentials are committed to Git.

## Troubleshooting

| Problem | Likely cause | What to check |
|---|---|---|
| `Server is not reachable` | Backend is stopped, URL is wrong, or network access is blocked | Check backend status, `VITE_API_BASE_URL`, HTTPS, and browser Network tab |
| Browser reports a CORS error | Backend does not allow the frontend origin or credentials | Configure exact allowed origin and credentialed CORS on the backend |
| Login works but later requests return 401 | Access/refresh token flow or cookie configuration is failing | Check backend refresh endpoint, token expiry, cookie settings, and browser cookie policy |
| Vercel page loads but nested route returns 404 | SPA rewrite is missing | Add the Vercel rewrite shown above if needed |
| API calls still use the old URL | Vite build contains the previous environment value | Update Vercel environment variable and redeploy |
| Atlas connection fails | Invalid URI, database user, password, or network access | Verify backend secret, URL-encoded credentials, Atlas user, and Network Access rules |
| Build fails | Dependency, Node version, or lint/build issue | Check Vercel build logs, Node version, lockfile, and run `npm ci && npm run build` locally |
| Data appears under the wrong company/year | Active context is missing or backend ignores context | Inspect request headers/parameters and backend tenant/context handling |

For API problems, inspect the browser's Developer Tools → **Network** tab and the backend's server logs. Do not paste tokens, passwords, or full database connection strings into issue reports.

## Security Notes

- Never expose MongoDB credentials, JWT secrets, payment secrets, or private API keys in frontend code or `VITE_` environment variables.
- Keep backend `.env` files out of source control.
- Configure authentication, role checks, company-level authorization, and input validation on the backend. Hiding a page or button in React is not authorization.
- Use HTTPS for frontend and backend production traffic.
- Restrict MongoDB Atlas network access and database-user permissions.
- Avoid logging access tokens, refresh tokens, passwords, payment data, or sensitive customer information.
- Review how browser storage and cookies are used for tokens before production and apply the security model required by your backend.

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes and run the available checks:

   ```bash
   npm run lint
   npm run build
   ```

4. Commit your changes with a clear message.
5. Open a pull request describing the change and how it was tested.

Run frontend commands from the `frontend/` directory.

---

<div align="center">
  <strong>Business Bill</strong><br />
  <sub>Business Billing · Inventory · Accounting</sub>
</div>
#   B u s i n e s s - b i l l _ f r o n t e n d  
 