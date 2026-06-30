import { NextResponse } from "next/server";
import { findById, tickets } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const ticket = findById(tickets, id);
  if (!ticket) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: requesterId is exposed without owner check.
  return NextResponse.json({ ...ticket, requestedBy: auth.user });
}
