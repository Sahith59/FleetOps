import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../lib/bold";
import { findById, quotes } from "../../../lib/data";
import { requireUserResponse } from "../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const quote = findById(quotes, id);
  if (!quote) return NextResponse.json({ error: "Quote not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: salesRepId is returned without caller scoping.
  return NextResponse.json({ ...quote, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
