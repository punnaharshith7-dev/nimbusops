# NimbusOps

Independently implemented MERN cloud resource and spending dashboard.

Features: AWS/Azure/GCP inventory, CRUD, spending breakdown, filters and budget overview.

## Setup
1. Install MongoDB locally.
2. In `server`, run `npm install`, copy `.env.example` to `.env`, and run `npm run dev`.
3. In `client`, run `npm install` and `npm run dev`.
4. Open http://localhost:5173.

## Attribution
Inspired by the cloud resource dashboard concept in [CloudPulse MERN](https://github.com/vakasaichaitanyareddy/cloudpulse-mern) by vakasaichaitanyareddy. Independently written code; no original source files copied. Original repository had no declared license when reviewed on December 18, 2026.

## Limitations
MVP for local development. No authentication; do not expose write APIs publicly without hardening.
