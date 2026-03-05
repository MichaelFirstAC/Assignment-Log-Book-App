import { NextResponse } from "next/server";

import {
  deleteAssignment,
  getAssignmentById,
  updateAssignment,
} from "@/lib/assignments-store";
import { validateAssignmentPayload } from "@/lib/assignment-schema";

interface Params {
  params: Promise<{ id: string }>;
}

const parseId = (idParam: string): number | null => {
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
};

export async function GET(_: Request, { params }: Params) {
  const { id: idParam } = await params;
  const id = parseId(idParam);

  if (id === null) {
    return NextResponse.json({ error: "Assignment ID must be a positive integer" }, { status: 400 });
  }

  const assignment = getAssignmentById(id);

  if (!assignment) {
    return NextResponse.json({ error: "Assignment not found" }, { status: 404 });
  }

  return NextResponse.json(assignment, { status: 200 });
}

export async function PUT(request: Request, { params }: Params) {
  const { id: idParam } = await params;
  const id = parseId(idParam);

  if (id === null) {
    return NextResponse.json({ error: "Assignment ID must be a positive integer" }, { status: 400 });
  }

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

  const assignment = updateAssignment(id, validation.data);

  if (!assignment) {
    return NextResponse.json({ error: "Assignment not found" }, { status: 404 });
  }

  return NextResponse.json(assignment, { status: 200 });
}

export async function DELETE(_: Request, { params }: Params) {
  const { id: idParam } = await params;
  const id = parseId(idParam);

  if (id === null) {
    return NextResponse.json({ error: "Assignment ID must be a positive integer" }, { status: 400 });
  }

  const deletedAssignment = deleteAssignment(id);

  if (!deletedAssignment) {
    return NextResponse.json({ error: "Assignment not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Assignment deleted" }, { status: 200 });
}
