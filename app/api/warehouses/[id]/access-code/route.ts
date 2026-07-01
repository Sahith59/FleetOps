import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../../lib/bold";
import { findById, warehouseCodes } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const warehouse = findById(warehouseCodes, id);
  if (!warehouse) return NextResponse.json({ error: "Warehouse access code not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: access.managerId is not matched to caller.
  return NextResponse.json({ ...warehouse, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
