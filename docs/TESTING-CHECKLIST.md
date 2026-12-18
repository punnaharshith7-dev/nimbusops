# Manual QA checklist

Record date, browser, MongoDB version and results when testing.

- [ ] Start MongoDB, API and Vite frontend without errors.
- [ ] GET /api/health reports database connected.
- [ ] Add a valid AWS resource; it appears in the inventory.
- [ ] Refresh browser; resource persists in MongoDB.
- [ ] Edit cost and status; totals and warnings update.
- [ ] Filter by Azure and search by name/region.
- [ ] Delete resource; refresh and confirm it remains deleted.
- [ ] Submit blank name and negative cost; UI or API rejects them.
- [ ] Send invalid provider and unknown fields to POST; receive 400.
- [ ] PUT and DELETE with invalid IDs; receive 400.
- [ ] PUT and DELETE with nonexistent valid ObjectId; receive 404.
- [ ] Stop MongoDB and verify the application reports an error.
- [ ] Test 375px mobile viewport and desktop layout.
- [ ] Run `cd server && npm test` and record results.
- [ ] Run `cd client && npm run build` and record results.

## Known limitations
- No authentication or authorization; local-development MVP only.
- Costs are user-entered estimates, not live cloud billing data.
- Budget is a fixed illustrative $12,000 and not persisted.
- No historical trend forecasting or notifications.
- No live deployment or screenshots until independently produced.
- No end-to-end integration tests yet; unit tests cover input validation.
