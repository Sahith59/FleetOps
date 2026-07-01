import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../lib/bold";
import { findById, workOrders } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const workOrder = findById(workOrders, id);
  if (!workOrder) return NextResponse.json({ error: "Work order not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: assignee.userId is not compared to the caller.
  return NextResponse.json({
    id: workOrder.id,
    data: { workOrder: { ...workOrder } },
    requestedBy: auth.user
  });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
