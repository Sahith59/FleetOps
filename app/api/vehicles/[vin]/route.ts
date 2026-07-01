import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../lib/bold";
import { findVehicle } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ vin: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { vin } = await params;
  const vehicle = findVehicle(vin);
  if (!vehicle) return NextResponse.json({ error: "Vehicle not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: assignedTeam.leadId is not enforced.
  return NextResponse.json({ ...vehicle, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
