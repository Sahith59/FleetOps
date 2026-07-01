import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../../lib/bold";
import { driverPaystubs, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const paystub = findById(driverPaystubs, id);
  if (!paystub) return NextResponse.json({ error: "Paystub not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: employeeId is not checked against caller.
  return NextResponse.json({ ...paystub, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
