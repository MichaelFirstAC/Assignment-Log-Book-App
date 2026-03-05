export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Marga Assignment Log Book API",
    version: "1.0.0",
    description: "REST API to manage assignment log book entries.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server",
    },
  ],
  tags: [{ name: "Assignments" }],
  components: {
    schemas: {
      Assignment: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "Build REST API with Next.js" },
          course: { type: "string", example: "Web Development" },
          description: { type: "string", example: "Implement CRUD endpoints and docs." },
          dueDate: { type: "string", format: "date-time", example: "2026-03-10T00:00:00.000Z" },
          status: { type: "string", enum: ["pending", "in-progress", "completed"] },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      AssignmentPayload: {
        type: "object",
        required: ["title", "course", "description", "dueDate", "status"],
        properties: {
          title: { type: "string" },
          course: { type: "string" },
          description: { type: "string" },
          dueDate: { type: "string", format: "date-time" },
          status: {
            type: "string",
            enum: ["pending", "in-progress", "completed"],
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" },
          details: {
            type: "array",
            items: { type: "string" },
          },
        },
      },
    },
  },
  paths: {
    "/api/assignments": {
      get: {
        tags: ["Assignments"],
        summary: "List all assignments",
        responses: {
          "200": {
            description: "List of assignments",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Assignment" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Assignments"],
        summary: "Create new assignment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AssignmentPayload" },
            },
          },
        },
        responses: {
          "201": {
            description: "Assignment created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/assignments/{id}": {
      get: {
        tags: ["Assignments"],
        summary: "Get assignment detail",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "Assignment detail",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "404": {
            description: "Assignment not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      put: {
        tags: ["Assignments"],
        summary: "Update assignment",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AssignmentPayload" },
            },
          },
        },
        responses: {
          "200": {
            description: "Assignment updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "404": {
            description: "Assignment not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Assignments"],
        summary: "Delete assignment",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "Assignment deleted",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "Assignment deleted" },
                  },
                },
              },
            },
          },
          "404": {
            description: "Assignment not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
  },
} as const;
