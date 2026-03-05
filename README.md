# YourName Assignment Log Book App (REST API)

This project is a REST API built with Next.js (App Router) for managing assignment log book entries.

## Features

- List assignments
- Create new assignment entry
- Get assignment detail
- Update assignment
- Delete assignment
- Swagger API documentation
- Endpoint tests with success and error scenarios

## Tech Stack

- Next.js 16 (App Router + Route Handlers)
- TypeScript
- Swagger (OpenAPI 3.0 JSON + Swagger UI)
- Vitest for endpoint testing

## API Design Table

| Endpoint | Method | Description | Success Response | Error Response |
|---|---|---|---|---|
| `/api/assignments` | `GET` | Get list of all assignments | `200` with `Assignment[]` | - |
| `/api/assignments` | `POST` | Create a new assignment | `201` with created `Assignment` | `400` invalid payload |
| `/api/assignments/:id` | `GET` | Get assignment detail by ID | `200` with `Assignment` | `400` invalid ID, `404` not found |
| `/api/assignments/:id` | `PUT` | Update assignment by ID | `200` with updated `Assignment` | `400` invalid ID/body, `404` not found |
| `/api/assignments/:id` | `DELETE` | Delete assignment by ID | `200` with delete message | `400` invalid ID, `404` not found |
| `/api/swagger` | `GET` | OpenAPI 3.0 JSON spec | `200` OpenAPI JSON | - |
| `/api-docs` | `GET` | Swagger UI page | `200` Swagger UI | - |

## Assignment Entity

```json
{
	"id": 1,
	"title": "Build REST API with Next.js",
	"course": "Web Development",
	"description": "Implement CRUD endpoints and docs",
	"dueDate": "2026-03-10T00:00:00.000Z",
	"status": "pending",
	"createdAt": "2026-03-05T10:00:00.000Z",
	"updatedAt": "2026-03-05T10:00:00.000Z"
}
```

Allowed `status` values: `pending`, `in-progress`, `completed`.

## Run Project

```bash
npm install
npm run dev
```

API base URL: `http://localhost:3000`

Swagger docs:

- `http://localhost:3000/api-docs`
- `http://localhost:3000/api/swagger`

## Test Endpoints (Success + Error)

Run all tests:

```bash
npm test
```

### Covered Test Scenarios

| Endpoint | Success Scenario | Error Scenario |
|---|---|---|
| `GET /api/assignments` | Returns empty array initially (`200`) | - |
| `POST /api/assignments` | Creates assignment with valid payload (`201`) | Invalid payload returns `400` |
| `GET /api/assignments/:id` | Returns assignment detail for existing ID (`200`) | Unknown ID returns `404` |
| `PUT /api/assignments/:id` | Updates assignment for existing ID (`200`) | Invalid payload returns `400` |
| `DELETE /api/assignments/:id` | Deletes assignment for existing ID (`200`) | Missing ID returns `404` |

## Notes

- Data storage currently uses in-memory array (for assignment/demo purpose).
- Data resets when server restarts.
