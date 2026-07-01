import { withBold } from "@boldsec/next";
import { NextResponse } from "next/server";
import { resolveCallerId } from "../../../../lib/bold";
import { assets, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

async function _bold_GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const asset = findById(assets, id);
  if (!asset) return NextResponse.json({ error: "Asset telemetry not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: telemetry.ownerId is not enforced.
  return NextResponse.json({ ...asset, requestedBy: auth.user });
}

export const GET = withBold(
  _bold_GET,
  { resolveCallerId }
);
