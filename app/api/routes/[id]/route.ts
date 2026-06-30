import { NextResponse } from "next/server";
import { findById, routes } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const routePlan = findById(routes, id);
  if (!routePlan) return NextResponse.json({ error: "Route plan not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: ownerUserId is returned without access control.
  return NextResponse.json({ ...routePlan, requestedBy: auth.user });
}
