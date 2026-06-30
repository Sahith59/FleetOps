import { NextResponse } from "next/server";
import { findById, workOrders } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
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
