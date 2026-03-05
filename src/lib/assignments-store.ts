import { Assignment, AssignmentPayload } from "@/lib/assignment-schema";

const assignments: Assignment[] = [];
let nextId = 1;

export const listAssignments = (): Assignment[] => {
  return assignments;
};

export const getAssignmentById = (id: number): Assignment | undefined => {
  return assignments.find((assignment) => assignment.id === id);
};

export const createAssignment = (payload: AssignmentPayload): Assignment => {
  const now = new Date().toISOString();
  const assignment: Assignment = {
    id: nextId++,
    ...payload,
    createdAt: now,
    updatedAt: now,
  };

  assignments.push(assignment);
  return assignment;
};

export const updateAssignment = (
  id: number,
  payload: AssignmentPayload,
): Assignment | undefined => {
  const assignment = getAssignmentById(id);

  if (!assignment) {
    return undefined;
  }

  assignment.title = payload.title;
  assignment.course = payload.course;
  assignment.description = payload.description;
  assignment.dueDate = payload.dueDate;
  assignment.status = payload.status;
  assignment.updatedAt = new Date().toISOString();

  return assignment;
};

export const deleteAssignment = (id: number): Assignment | undefined => {
  const index = assignments.findIndex((assignment) => assignment.id === id);

  if (index === -1) {
    return undefined;
  }

  const [deletedAssignment] = assignments.splice(index, 1);
  return deletedAssignment;
};

export const resetAssignmentsStore = (): void => {
  assignments.splice(0, assignments.length);
  nextId = 1;
};
