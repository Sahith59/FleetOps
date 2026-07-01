import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../../lib/bold";
import { customerContracts, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const contractBundle = findById(customerContracts, id);
  if (!contractBundle) return NextResponse.json({ error: "Customer contract bundle not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: contracts[].accountOwnerId is not enforced.
  return NextResponse.json({ ...contractBundle, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
