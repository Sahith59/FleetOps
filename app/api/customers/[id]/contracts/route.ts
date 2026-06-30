import { NextResponse } from "next/server";
import { customerContracts, findById } from "../../../../lib/data";
import { requireUserResponse } from "../../../../lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const auth = await requireUserResponse();
  if (auth.response) return auth.response;

  const { id } = await params;
  const contractBundle = findById(customerContracts, id);
  if (!contractBundle) return NextResponse.json({ error: "Customer contract bundle not found." }, { status: 404 });

  // Intentional BOLA/IDOR for BoLD testing: contracts[].accountOwnerId is not enforced.
  return NextResponse.json({ ...contractBundle, requestedBy: auth.user });
}
