export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  region: string;
};

export type EndpointRecord = {
  label: string;
  id: string;
  ownerLabel: string;
  ownerValue: string;
};

export type EndpointDefinition = {
  key: string;
  name: string;
  route: string;
  ownerPath: string;
  method: "GET";
  records: EndpointRecord[];
};

export const users: User[] = [
  {
    id: "usr_501",
    name: "Nora Singh",
    email: "nora@fleetops.test",
    password: "demo1234",
    role: "Dispatch Lead",
    region: "Northeast"
  },
  {
    id: "usr_502",
    name: "Eli Morgan",
    email: "eli@fleetops.test",
    password: "demo1234",
    role: "Fleet Finance",
    region: "Midwest"
  },
  {
    id: "usr_503",
    name: "Priya Rao",
    email: "priya@fleetops.test",
    password: "demo1234",
    role: "Field Operations",
    region: "Pacific"
  }
];

export function publicUser(user: User) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    region: user.region
  };
}

export const shipments = [
  {
    id: "shp_7001",
    ownerId: "usr_501",
    lane: "Boston -> Newark",
    status: "in_transit",
    cargo: "Medical refrigeration units",
    eta: "2026-07-01T13:30:00.000Z",
    securityNote: "Receiver requires signed temperature chain before unloading."
  },
  {
    id: "shp_7002",
    ownerId: "usr_502",
    lane: "Chicago -> St. Louis",
    status: "exception_review",
    cargo: "Retail payment terminals",
    eta: "2026-07-01T18:10:00.000Z",
    securityNote: "Trailer seal mismatch reported by dock team."
  },
  {
    id: "shp_7003",
    ownerId: "usr_503",
    lane: "Oakland -> Reno",
    status: "scheduled",
    cargo: "Industrial batteries",
    eta: "2026-07-02T09:25:00.000Z",
    securityNote: "Hazmat placard inspection required at origin."
  }
];

export const workOrders = [
  {
    id: "wo_4401",
    assignee: { userId: "usr_501", name: "Nora Singh" },
    asset: "Trailer TR-19",
    priority: "high",
    repairWindow: "2026-06-30 14:00-17:00",
    notes: "ABS warning appeared after hard-brake event."
  },
  {
    id: "wo_4402",
    assignee: { userId: "usr_502", name: "Eli Morgan" },
    asset: "Yard scanner YS-08",
    priority: "medium",
    repairWindow: "2026-07-01 09:00-11:00",
    notes: "Scanner intermittently loses Wi-Fi during gate scans."
  },
  {
    id: "wo_4403",
    assignee: { userId: "usr_503", name: "Priya Rao" },
    asset: "Truck TK-42",
    priority: "critical",
    repairWindow: "2026-06-30 11:30-13:00",
    notes: "Cooling fan failed during mountain route pre-check."
  }
];

export const invoices = [
  {
    id: "inv_8801",
    customer: { name: "Northstar Clinics", ownerId: "usr_501" },
    amount: 18420,
    status: "pending_approval",
    memo: "Cold-chain surcharge and weekend dock labor."
  },
  {
    id: "inv_8802",
    customer: { name: "Ledger Retail", ownerId: "usr_502" },
    amount: 27410,
    status: "collection_hold",
    memo: "Seal exception credit dispute under review."
  },
  {
    id: "inv_8803",
    customer: { name: "Aster Manufacturing", ownerId: "usr_503" },
    amount: 12980,
    status: "draft",
    memo: "Expedited pickup pricing awaiting approval."
  }
];

export const vehicles = [
  {
    vin: "VIN-FLT-9001",
    assignedTeam: { leadId: "usr_501", depot: "BOS-2" },
    plate: "MA-71K",
    odometer: 184233,
    telematics: "engine_idle_spike"
  },
  {
    vin: "VIN-FLT-9002",
    assignedTeam: { leadId: "usr_502", depot: "CHI-4" },
    plate: "IL-83Q",
    odometer: 94201,
    telematics: "door_sensor_fault"
  },
  {
    vin: "VIN-FLT-9003",
    assignedTeam: { leadId: "usr_503", depot: "OAK-1" },
    plate: "CA-19D",
    odometer: 139442,
    telematics: "battery_voltage_drop"
  }
];

export const routes = [
  {
    id: "route_ne_17",
    ownerUserId: "usr_501",
    corridor: "I-95 North",
    stops: ["Boston", "Providence", "Newark"],
    risk: "weather delay"
  },
  {
    id: "route_mw_22",
    ownerUserId: "usr_502",
    corridor: "I-55 South",
    stops: ["Chicago", "Springfield", "St. Louis"],
    risk: "dock congestion"
  },
  {
    id: "route_pc_31",
    ownerUserId: "usr_503",
    corridor: "I-80 East",
    stops: ["Oakland", "Sacramento", "Reno"],
    risk: "chain controls"
  }
];

export const warehouseCodes = [
  {
    id: "wh_bos_02",
    access: { managerId: "usr_501", code: "BOS-17-ALPHA" },
    dock: "BOS cold storage",
    expiresAt: "2026-06-30T23:00:00.000Z"
  },
  {
    id: "wh_chi_04",
    access: { managerId: "usr_502", code: "CHI-42-BRAVO" },
    dock: "Chicago secure yard",
    expiresAt: "2026-07-01T03:00:00.000Z"
  },
  {
    id: "wh_oak_01",
    access: { managerId: "usr_503", code: "OAK-88-CEDAR" },
    dock: "Oakland hazmat cage",
    expiresAt: "2026-07-01T06:00:00.000Z"
  }
];

export const driverPaystubs = [
  {
    id: "drv_3101",
    employeeId: "usr_501",
    driverName: "Nora Singh",
    grossPay: 2460,
    deductions: 415,
    period: "2026-W26"
  },
  {
    id: "drv_3102",
    employeeId: "usr_502",
    driverName: "Eli Morgan",
    grossPay: 2190,
    deductions: 392,
    period: "2026-W26"
  },
  {
    id: "drv_3103",
    employeeId: "usr_503",
    driverName: "Priya Rao",
    grossPay: 2535,
    deductions: 441,
    period: "2026-W26"
  }
];

export const customerContracts = [
  {
    id: "cust_northstar",
    contracts: [
      { id: "con_1001", accountOwnerId: "usr_501", value: 214000, renewal: "2026-09-15" }
    ],
    escalationContact: "procurement@northstar.example"
  },
  {
    id: "cust_ledger",
    contracts: [
      { id: "con_1002", accountOwnerId: "usr_502", value: 348000, renewal: "2026-10-01" }
    ],
    escalationContact: "ops@ledger.example"
  },
  {
    id: "cust_aster",
    contracts: [
      { id: "con_1003", accountOwnerId: "usr_503", value: 188000, renewal: "2026-08-20" }
    ],
    escalationContact: "logistics@aster.example"
  }
];

export const tickets = [
  {
    id: "tkt_6101",
    requesterId: "usr_501",
    subject: "Receiver rejected temperature log",
    messages: ["Dock manager requested full reefer history.", "Escalated to cold-chain compliance."]
  },
  {
    id: "tkt_6102",
    requesterId: "usr_502",
    subject: "Payment terminal shipment seal mismatch",
    messages: ["Photographs uploaded by guard shack.", "Finance hold remains active."]
  },
  {
    id: "tkt_6103",
    requesterId: "usr_503",
    subject: "Hazmat route permit missing",
    messages: ["State permit desk contacted.", "Pickup shifted by four hours."]
  }
];

export const expenses = [
  {
    id: "exp_5101",
    submittedBy: "usr_501",
    vendor: "Harbor Diesel",
    amount: 612.42,
    receiptToken: "rcpt_bos_61242"
  },
  {
    id: "exp_5102",
    submittedBy: "usr_502",
    vendor: "Midway Yard Services",
    amount: 1480.1,
    receiptToken: "rcpt_chi_148010"
  },
  {
    id: "exp_5103",
    submittedBy: "usr_503",
    vendor: "Sierra Chain Crew",
    amount: 890.0,
    receiptToken: "rcpt_reno_89000"
  }
];

export const assets = [
  {
    id: "asset_temp_01",
    telemetry: { ownerId: "usr_501", temperatureF: 35.8, batteryPct: 72 },
    location: "Newark dock 7"
  },
  {
    id: "asset_gate_08",
    telemetry: { ownerId: "usr_502", temperatureF: 69.2, batteryPct: 28 },
    location: "Chicago gatehouse"
  },
  {
    id: "asset_haz_12",
    telemetry: { ownerId: "usr_503", temperatureF: 78.4, batteryPct: 64 },
    location: "Oakland cage 3"
  }
];

export const quotes = [
  {
    id: "quote_7301",
    salesRepId: "usr_501",
    customer: "Northstar Clinics",
    proposedRate: 3.92,
    approvalCeiling: 4.45
  },
  {
    id: "quote_7302",
    salesRepId: "usr_502",
    customer: "Ledger Retail",
    proposedRate: 2.88,
    approvalCeiling: 3.2
  },
  {
    id: "quote_7303",
    salesRepId: "usr_503",
    customer: "Aster Manufacturing",
    proposedRate: 4.1,
    approvalCeiling: 4.72
  }
];

export const endpointDefinitions: EndpointDefinition[] = [
  {
    key: "shipments",
    name: "Shipment Manifest",
    route: "/api/shipments/{id}",
    ownerPath: "ownerId",
    method: "GET",
    records: shipments.map((item) => ({ label: item.lane, id: item.id, ownerLabel: "ownerId", ownerValue: item.ownerId }))
  },
  {
    key: "work-orders",
    name: "Maintenance Work Order",
    route: "/api/work-orders/{id}",
    ownerPath: "data.workOrder.assignee.userId",
    method: "GET",
    records: workOrders.map((item) => ({
      label: item.asset,
      id: item.id,
      ownerLabel: "assignee.userId",
      ownerValue: item.assignee.userId
    }))
  },
  {
    key: "invoices",
    name: "Customer Invoice",
    route: "/api/invoices/{id}",
    ownerPath: "customer.ownerId",
    method: "GET",
    records: invoices.map((item) => ({
      label: item.customer.name,
      id: item.id,
      ownerLabel: "customer.ownerId",
      ownerValue: item.customer.ownerId
    }))
  },
  {
    key: "vehicles",
    name: "Vehicle Profile",
    route: "/api/vehicles/{vin}",
    ownerPath: "assignedTeam.leadId",
    method: "GET",
    records: vehicles.map((item) => ({
      label: item.plate,
      id: item.vin,
      ownerLabel: "assignedTeam.leadId",
      ownerValue: item.assignedTeam.leadId
    }))
  },
  {
    key: "routes",
    name: "Route Plan",
    route: "/api/routes/{id}",
    ownerPath: "ownerUserId",
    method: "GET",
    records: routes.map((item) => ({ label: item.corridor, id: item.id, ownerLabel: "ownerUserId", ownerValue: item.ownerUserId }))
  },
  {
    key: "warehouse-codes",
    name: "Warehouse Access Code",
    route: "/api/warehouses/{id}/access-code",
    ownerPath: "access.managerId",
    method: "GET",
    records: warehouseCodes.map((item) => ({
      label: item.dock,
      id: item.id,
      ownerLabel: "access.managerId",
      ownerValue: item.access.managerId
    }))
  },
  {
    key: "driver-paystubs",
    name: "Driver Paystub",
    route: "/api/drivers/{id}/paystub",
    ownerPath: "employeeId",
    method: "GET",
    records: driverPaystubs.map((item) => ({
      label: item.driverName,
      id: item.id,
      ownerLabel: "employeeId",
      ownerValue: item.employeeId
    }))
  },
  {
    key: "customer-contracts",
    name: "Customer Contracts",
    route: "/api/customers/{id}/contracts",
    ownerPath: "contracts[].accountOwnerId",
    method: "GET",
    records: customerContracts.map((item) => ({
      label: item.escalationContact,
      id: item.id,
      ownerLabel: "contracts[0].accountOwnerId",
      ownerValue: item.contracts[0]?.accountOwnerId || ""
    }))
  },
  {
    key: "ticket-messages",
    name: "Support Ticket Messages",
    route: "/api/tickets/{id}/messages",
    ownerPath: "requesterId",
    method: "GET",
    records: tickets.map((item) => ({ label: item.subject, id: item.id, ownerLabel: "requesterId", ownerValue: item.requesterId }))
  },
  {
    key: "expense-receipts",
    name: "Expense Receipt",
    route: "/api/expenses/{id}/receipt",
    ownerPath: "submittedBy",
    method: "GET",
    records: expenses.map((item) => ({ label: item.vendor, id: item.id, ownerLabel: "submittedBy", ownerValue: item.submittedBy }))
  },
  {
    key: "asset-telemetry",
    name: "Asset Telemetry",
    route: "/api/assets/{id}/telemetry",
    ownerPath: "telemetry.ownerId",
    method: "GET",
    records: assets.map((item) => ({
      label: item.location,
      id: item.id,
      ownerLabel: "telemetry.ownerId",
      ownerValue: item.telemetry.ownerId
    }))
  },
  {
    key: "quotes",
    name: "Private Quote",
    route: "/api/quotes/{id}",
    ownerPath: "salesRepId",
    method: "GET",
    records: quotes.map((item) => ({ label: item.customer, id: item.id, ownerLabel: "salesRepId", ownerValue: item.salesRepId }))
  }
];

export function findUserByEmail(email: string) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string) {
  return users.find((user) => user.id === id);
}

export function findById<T extends { id: string }>(items: T[], id: string) {
  return items.find((item) => item.id === id);
}

export function findVehicle(vin: string) {
  return vehicles.find((vehicle) => vehicle.vin === vin);
}
