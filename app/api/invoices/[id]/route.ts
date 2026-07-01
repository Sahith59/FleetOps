import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../lib/bold";
import { findById, invoices } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const invoice = findById(invoices, id);
  if (!invoice) return NextResponse.json({ error: "Invoice not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: customer.ownerId is exposed without owner scoping.
  return NextResponse.json({ ...invoice, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
