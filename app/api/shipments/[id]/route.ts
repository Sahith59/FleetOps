import { NextResponse } from "next/server";
import { findById, shipments } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const shipment = findById(shipments, id);
  if (!shipment) return NextResponse.json({ error: "Shipment not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: authenticated, but no ownerId check.
  return NextResponse.json({ ...shipment, requestedBy: auth.user });
}
