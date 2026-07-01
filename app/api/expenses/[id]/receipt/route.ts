import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../../lib/bold";
import { expenses, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const expense = findById(expenses, id);
  if (!expense) return NextResponse.json({ error: "Expense receipt not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: submittedBy is not compared to caller.
  return NextResponse.json({ ...expense, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
