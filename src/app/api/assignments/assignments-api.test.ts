import { beforeEach, describe, expect, it } from "vitest";

import { GET as getAssignmentById, PUT, DELETE } from "@/app/api/assignments/[id]/route";
import { GET as listAssignments, POST } from "@/app/api/assignments/route";
import { resetAssignmentsStore } from "@/lib/assignments-store";

const validPayload = {
  title: "REST API Homework",
  course: "Web Programming",
  description: "Create all CRUD endpoints",
  dueDate: "2026-03-20T10:00:00.000Z",
  status: "pending",
};

const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe("Assignments API", () => {
  beforeEach(() => {
    resetAssignmentsStore();
  });

  it("GET /api/assignments should return empty array initially", async () => {
    const response = await listAssignments();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual([]);
  });

  it("POST /api/assignments should create assignment (success scenario)", async () => {
    const request = new Request("http://localhost/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.id).toBe(1);
    expect(data.title).toBe(validPayload.title);
  });

  it("POST /api/assignments should fail on invalid payload (error scenario)", async () => {
    const request = new Request("http://localhost/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe("Invalid assignment payload");
    expect(Array.isArray(data.details)).toBe(true);
  });

  it("GET /api/assignments/:id should return detail (success scenario)", async () => {
    const createRequest = new Request("http://localhost/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    await POST(createRequest);

    const response = await getAssignmentById(new Request("http://localhost/api/assignments/1"), params("1"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.id).toBe(1);
  });

  it("GET /api/assignments/:id should return 404 for unknown ID (error scenario)", async () => {
    const response = await getAssignmentById(new Request("http://localhost/api/assignments/99"), params("99"));
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.error).toBe("Assignment not found");
  });

  it("PUT /api/assignments/:id should update assignment (success scenario)", async () => {
    const createRequest = new Request("http://localhost/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    await POST(createRequest);

    const updatePayload = {
      ...validPayload,
      title: "Updated Homework",
      status: "in-progress",
    };

    const updateRequest = new Request("http://localhost/api/assignments/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatePayload),
    });

    const response = await PUT(updateRequest, params("1"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.title).toBe("Updated Homework");
    expect(data.status).toBe("in-progress");
  });

  it("PUT /api/assignments/:id should return 400 on invalid body (error scenario)", async () => {
    const updateRequest = new Request("http://localhost/api/assignments/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Test",
        course: "Web Programming",
        description: "desc",
        dueDate: "not-a-date",
        status: "pending",
      }),
    });

    const response = await PUT(updateRequest, params("1"));

    expect(response.status).toBe(400);
  });

  it("DELETE /api/assignments/:id should delete assignment (success scenario)", async () => {
    const createRequest = new Request("http://localhost/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    await POST(createRequest);

    const response = await DELETE(new Request("http://localhost/api/assignments/1"), params("1"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.message).toBe("Assignment deleted");
  });

  it("DELETE /api/assignments/:id should return 404 for missing assignment (error scenario)", async () => {
    const response = await DELETE(new Request("http://localhost/api/assignments/404"), params("404"));
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.error).toBe("Assignment not found");
  });
});
