import { NextResponse } from "next/server";

import {
  createAssignment,
  listAssignments,
} from "@/lib/assignments-store";
import { validateAssignmentPayload } from "@/lib/assignment-schema";

export async function GET() {
  return NextResponse.json(listAssignments(), { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const validation = validateAssignmentPayload(body);

  if (!validation.valid) {
    return NextResponse.json(
      {
        error: "Invalid assignment payload",
        details: validation.errors,
      },
      { status: 400 },
    );
  }

  const assignment = createAssignment(validation.data);
  return NextResponse.json(assignment, { status: 201 });
}
