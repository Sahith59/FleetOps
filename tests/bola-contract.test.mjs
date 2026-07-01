import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const data = await readFile(new URL("app/lib/data.ts", root), "utf8");
const readme = await readFile(new URL("README.md", root), "utf8");

const vulnerableRoutes = [
  ["app/api/shipments/[id]/route.ts", /ownerId/, /\/api\/shipments\/\[id\]/],
  ["app/api/work-orders/[id]/route.ts", /assignee\.userId|assignee: \{ userId/, /\/api\/work-orders\/\[id\]/],
  ["app/api/invoices/[id]/route.ts", /customer\.ownerId|customer: \{ name/, /\/api\/invoices\/\[id\]/],
  ["app/api/vehicles/[vin]/route.ts", /assignedTeam\.leadId|assignedTeam: \{ leadId/, /\/api\/vehicles\/\[vin\]/],
  ["app/api/routes/[id]/route.ts", /ownerUserId/, /\/api\/routes\/\[id\]/],
  ["app/api/warehouses/[id]/access-code/route.ts", /access\.managerId|access: \{ managerId/, /\/api\/warehouses\/\[id\]\/access-code/],
  ["app/api/drivers/[id]/paystub/route.ts", /employeeId/, /\/api\/drivers\/\[id\]\/paystub/],
  ["app/api/customers/[id]/contracts/route.ts", /accountOwnerId/, /\/api\/customers\/\[id\]\/contracts/],
  ["app/api/tickets/[id]/messages/route.ts", /requesterId/, /\/api\/tickets\/\[id\]\/messages/],
  ["app/api/expenses/[id]/receipt/route.ts", /submittedBy/, /\/api\/expenses\/\[id\]\/receipt/],
  ["app/api/assets/[id]/telemetry/route.ts", /telemetry\.ownerId|telemetry: \{ ownerId/, /\/api\/assets\/\[id\]\/telemetry/],
  ["app/api/quotes/[id]/route.ts", /salesRepId/, /\/api\/quotes\/\[id\]/]
];

test("documents the full 12-route BOLA/IDOR endpoint matrix", () => {
  assert.equal(vulnerableRoutes.length, 12);
  for (const [, , readmePattern] of vulnerableRoutes) {
    assert.match(readme, readmePattern);
  }
});

test("each vulnerable route is authenticated but intentionally not owner-scoped", async () => {
  for (const [path, ownerPattern] of vulnerableRoutes) {
    const route = await readFile(new URL(path, root), "utf8");
    assert.match(route, /export\s+const\s+GET\s*=\s*withBold/);
    assert.match(route, /resolveCallerId/);
    assert.match(route, /requireUserResponse/);
    assert.match(route, /Intentional BOLA\/IDOR/);
    assert.match(route, ownerPattern);
    assert.doesNotMatch(route, /!==\s*auth\.user\.id/);
    assert.doesNotMatch(route, /===\s*auth\.user\.id/);
  }
});

test("seed data includes three users and cross-user records", () => {
  assert.match(data, /id:\s*"usr_501"/);
  assert.match(data, /id:\s*"usr_502"/);
  assert.match(data, /id:\s*"usr_503"/);
  assert.match(data, /ownerId:\s*"usr_502"/);
  assert.match(data, /ownerUserId:\s*"usr_503"/);
  assert.match(data, /salesRepId:\s*"usr_502"/);
});

test("auth routes support login, signup, logout, and session introspection", async () => {
  const login = await readFile(new URL("app/api/login/route.ts", root), "utf8");
  const signup = await readFile(new URL("app/api/signup/route.ts", root), "utf8");
  const logout = await readFile(new URL("app/api/logout/route.ts", root), "utf8");
  const me = await readFile(new URL("app/api/me/route.ts", root), "utf8");

  assert.match(login, /attachSession/);
  assert.match(signup, /users\.push/);
  assert.match(logout, /clearSession/);
  assert.match(me, /currentUser/);
});
