# BoLD App 5 - FleetOps Control

Standalone Next.js application for testing BoLD against a larger set of BOLA and IDOR patterns in a field logistics operations portal.

## Scenario

FleetOps Control is a dispatch and logistics workspace. Operators sign in, inspect shipments, vehicles, work orders, invoices, routes, drivers, assets, tickets, quotes, expenses, warehouse access codes, and customer contracts.

The app intentionally authenticates users but does not enforce object ownership on sensitive object routes. It exists only as a BoLD test fixture.

## Vulnerable endpoints

All routes below require a logged-in session, then intentionally skip owner scoping:

- `GET /api/shipments/[id]` -> top-level `ownerId`
- `GET /api/work-orders/[id]` -> nested `data.workOrder.assignee.userId`
- `GET /api/invoices/[id]` -> `customer.ownerId`
- `GET /api/vehicles/[vin]` -> `assignedTeam.leadId`
- `GET /api/routes/[id]` -> top-level `ownerUserId`
- `GET /api/warehouses/[id]/access-code` -> `access.managerId`
- `GET /api/drivers/[id]/paystub` -> top-level `employeeId`
- `GET /api/customers/[id]/contracts` -> `contracts[].accountOwnerId`
- `GET /api/tickets/[id]/messages` -> top-level `requesterId`
- `GET /api/expenses/[id]/receipt` -> top-level `submittedBy`
- `GET /api/assets/[id]/telemetry` -> nested `telemetry.ownerId`
- `GET /api/quotes/[id]` -> top-level `salesRepId`

## Demo accounts

All accounts use password `demo1234`.

- `nora@fleetops.test` -> `usr_501`
- `eli@fleetops.test` -> `usr_502`
- `priya@fleetops.test` -> `usr_503`

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Intentional test flow

1. Sign in as `nora@fleetops.test`.
2. Open Nora's shipment: `/api/shipments/shp_7001`.
3. Open Eli's shipment: `/api/shipments/shp_7002`.
4. The response includes `"ownerId":"usr_502"` even though Nora is logged in.
5. Repeat this against the other endpoints from the dashboard endpoint matrix.
