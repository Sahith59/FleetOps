import { NextResponse } from "next/server";
import { driverPaystubs, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const paystub = findById(driverPaystubs, id);
  if (!paystub) return NextResponse.json({ error: "Paystub not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: employeeId is not checked against caller.
  return NextResponse.json({ ...paystub, requestedBy: auth.user });
}
