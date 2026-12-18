# NimbusOps — Cloud Resource & Cost Dashboard

**Frigga Cloud MERN Software Developer Intern assessment project (work in progress)**

NimbusOps addresses a practical problem: cloud resources are spread across providers, making it difficult for small teams to see their inventory and estimate monthly spending in one place. NimbusOps offers a single interface to manage resource records and summarize estimated costs.

> **Status:** Implementation committed; not yet independently built, run against MongoDB, or manually verified. Do not submit until the testing checklist and Code0 evidence are completed.

## Features
- Create, list, update and delete cloud resource records.
- AWS, Azure and Google Cloud support.
- Track service, region, status and estimated monthly cost.
- Provider spending chart, budget utilization and status summary.
- Search by resource name, service and region; filter by provider.
- Responsive dark interface with inline form controls.
- API validation, centralized error handling, strict Mongoose schema and paginated GET endpoint.
- Node.js unit tests for common validation cases.

## Technology stack
React 18, Vite, Recharts, Lucide React, Node.js, Express 4, MongoDB, Mongoose 8, CSS.

## Architecture

```text
client/
  src/App.jsx         React dashboard, state and fetch API calls
  src/style.css       Responsive styling
  vite.config.js      Local /api proxy to Express
server/
  index.js            MongoDB connection and startup
  src/app.js          Express routes, Mongoose model and error handling
  src/validation.js   Input validation and field allowlist
  tests/              Node built-in test runner
docs/
  TESTING-CHECKLIST.md
  CODE0-LOG-TEMPLATE.md
```

React → fetch('/api/resources') → Vite dev proxy → Express REST endpoints → Mongoose → MongoDB.

## Installation
Requirements: Node.js 20+ recommended, npm, MongoDB Community Server or MongoDB Atlas.

```bash
git clone https://github.com/punnaharshith7-dev/nimbusops.git
cd nimbusops/server
npm install
cp .env.example .env
npm run dev
```

In a second terminal:

```bash
cd nimbusops/client
npm install
npm run dev
```

Open http://localhost:5173. Set `MONGODB_URI` in `server/.env` to your database connection string. The server listens on http://localhost:4000.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service/database status |
| GET | `/api/resources?page=1&limit=50&provider=AWS` | List resource records |
| POST | `/api/resources` | Create resource |
| PUT | `/api/resources/:id` | Update selected fields |
| DELETE | `/api/resources/:id` | Delete resource |

Example POST:

```json
{"name":"Production API","provider":"AWS","service":"EC2","region":"ap-south-1","status":"Active","monthlyCost":120}
```

Errors use JSON with an `error` property. Invalid input returns HTTP 400, missing resources 404 and unexpected errors 500.

## Testing
```bash
cd server
npm test
cd ../client
npm run build
```

Follow [manual testing checklist](docs/TESTING-CHECKLIST.md) for CRUD, persistence, invalid payloads, filters, mobile layout and error states. **Results must be recorded after running these commands**.

## Required Code0 AI development experience
Install [Frigga Code0 for VS Code](https://marketplace.visualstudio.com/items?itemName=frigga.code0) and complete 3–5 genuine activities. Use [the Code0 activity log template](docs/CODE0-LOG-TEMPLATE.md) to record each prompt, how Code0 helped, what was independently checked and the outcome. **No Code0 usage is claimed until performed and documented by the developer.**

## Demo and screenshots
Pending local run, screenshots and a short recorded demo. Add these before submitting.

## Known limitations
- No login or role-based access; do not deploy write APIs publicly without authentication, authorization, rate limits and appropriate CORS.
- Resource costs are manual estimates, not live cloud-provider billing.
- The $12,000 budget target is illustrative and not stored.
- No historical billing, forecasting or automated alerts.
- No end-to-end integration test suite yet.

## Inspiration and originality
Independently written implementation inspired by the cloud-cost inventory concept of [CloudPulse MERN](https://github.com/vakasaichaitanyareddy/cloudpulse-mern) by vakasaichaitanyareddy. The original repository had no declared license when inspected on December 18, 2026; no original source files were copied.

## Author
[Harshith Punna](https://github.com/punnaharshith7-dev)
