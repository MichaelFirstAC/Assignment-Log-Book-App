export const ASSIGNMENT_STATUSES = ["pending", "in-progress", "completed"] as const;

export type AssignmentStatus = (typeof ASSIGNMENT_STATUSES)[number];

export interface Assignment {
  id: number;
  title: string;
  course: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentPayload {
  title: string;
  course: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
}

export type ValidationResult =
  | { valid: true; data: AssignmentPayload }
  | { valid: false; errors: string[] };

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isValidDateString = (value: string): boolean => {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
};

export const validateAssignmentPayload = (payload: unknown): ValidationResult => {
  if (!payload || typeof payload !== "object") {
    return { valid: false, errors: ["Request body must be a JSON object."] };
  }

  const body = payload as Partial<Record<keyof AssignmentPayload, unknown>>;
  const errors: string[] = [];

  if (!isNonEmptyString(body.title)) {
    errors.push("title is required and must be a non-empty string.");
  }

  if (!isNonEmptyString(body.course)) {
    errors.push("course is required and must be a non-empty string.");
  }

  if (!isNonEmptyString(body.description)) {
    errors.push("description is required and must be a non-empty string.");
  }

  if (!isNonEmptyString(body.dueDate) || !isValidDateString(body.dueDate)) {
    errors.push("dueDate is required and must be a valid date string.");
  }

  if (!isNonEmptyString(body.status) || !ASSIGNMENT_STATUSES.includes(body.status as AssignmentStatus)) {
    errors.push(`status must be one of: ${ASSIGNMENT_STATUSES.join(", ")}.`);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const title = (body.title as string).trim();
  const course = (body.course as string).trim();
  const description = (body.description as string).trim();
  const dueDate = new Date(body.dueDate as string).toISOString();
  const status = body.status as AssignmentStatus;

  return {
    valid: true,
    data: {
      title,
      course,
      description,
      dueDate,
      status,
    },
  };
};
