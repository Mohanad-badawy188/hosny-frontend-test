# BACKEND PROMPT — Course Suggestions ("Suggest a Course")

Build a small, self-contained **Course Suggestions** feature for the Hosny platform. On the `/all-courses` page there is now a card ("لم تجد مادتك؟") that opens a popup where a visitor submits a **course name**, **course code**, **university**, **student name**, and **student number** they want us to add. This document specifies the backend needed to store and manage those suggestions.

This feature is **independent** of the existing course `Course` / `University` / `Field` tables. Do **not** reuse or write into those tables. Suggestions are free-text requests, not real catalog entities.

## 1. Data model

Create one dedicated table.

### `CourseSuggestion`
- `id` (UUID, primary key)
- `courseName` (string, required, max 200) — free text as typed by the user
- `university` (string, required, max 200) — free text as typed by the user
- `studentName` (string, required, max 200) — student's full name as typed
- `studentNumber` (string, required, max 200) — student ID / university number as typed
- `courseCode` (string, required, max 200) — course code as typed (e.g. MATH101)
- `userId` (FK → User, nullable) — set only if the request is authenticated
- `status` (enum: `PENDING`, `REVIEWED`, `DONE`, `REJECTED`, default `PENDING`)
- `adminNote` (string/text, nullable) — internal note written by an admin
- `createdAt` (datetime)
- `updatedAt` (datetime)

Notes:
- Keep all free-text fields exactly as submitted (trim whitespace only).
- `userId` is optional because the submit endpoint is public. If a valid Bearer token is present, resolve the user and store `userId`; otherwise leave it null.
- Suggested indexes: `status`, `createdAt`.
- Migration: existing rows without the new columns — backfill empty strings (if NOT NULL) or allow nullable temporarily; new submissions must always send all three new fields.

## 2. Public endpoint (no authentication required)

### `POST /courses/suggestions`
Submit a new suggestion. Authentication is optional — if a valid Bearer token is sent, associate the suggestion with that user.

Request body:
```json
{
  "courseName": "التحليل الرياضي",
  "university": "جامعة الملك سعود",
  "studentName": "أحمد محمد",
  "studentNumber": "441234567",
  "courseCode": "MATH101"
}
```

Validation:
- `courseName`: required, non-empty after trim, max 200 chars
- `university`: required, non-empty after trim, max 200 chars
- `studentName`: required, non-empty after trim, max 200 chars
- `studentNumber`: required, non-empty after trim, max 200 chars
- `courseCode`: required, non-empty after trim, max 200 chars
- Reject with `400` and a clear message if validation fails.

Behavior:
- Trim all five fields before saving.
- If a valid Bearer token is present, set `userId`; otherwise `userId = null`.
- Apply light rate limiting (e.g. per IP, a few submissions per minute) to prevent spam.

Response (`201`):
```json
{
  "id": "uuid",
  "message": "تم إرسال اقتراحك بنجاح"
}
```

The frontend server action ([`server-actions/course-suggestions.ts`](../server-actions/course-suggestions.ts)) expects `{ id, message }` and calls this via the shared api helper (which auto-attaches the Bearer token when the user is logged in).

## 3. Admin endpoints (authenticated, role: ADMIN)

All admin endpoints require an `ADMIN` role. Enforce this on the backend (the frontend middleware only guards page routes).

### `GET /admin/course-suggestions`
List suggestions with pagination, filtering and search.

Query params:
- `status` (optional): one of `PENDING`, `REVIEWED`, `DONE`, `REJECTED`
- `search` (optional): matches `courseName`, `university`, `studentName`, `studentNumber`, or `courseCode` (case-insensitive, partial)
- `page` (optional, default 1)
- `limit` (optional, default 20, max 100)

Response:
```json
{
  "suggestions": [
    {
      "id": "uuid",
      "courseName": "التحليل الرياضي",
      "university": "جامعة الملك سعود",
      "studentName": "أحمد محمد",
      "studentNumber": "441234567",
      "courseCode": "MATH101",
      "userId": "uuid-or-null",
      "user": { "id": "uuid", "name": "...", "email": "..." },
      "status": "PENDING",
      "adminNote": null,
      "createdAt": "2026-07-21T10:00:00.000Z",
      "updatedAt": "2026-07-21T10:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```
- Sort by `createdAt` descending by default.
- Include a minimal `user` object when `userId` is set (id, name, email); omit or null when anonymous.

### `PATCH /admin/course-suggestions/:id`
Update a suggestion's status and/or admin note.

Request body (any subset):
```json
{
  "status": "DONE",
  "adminNote": "تمت إضافة المادة"
}
```

Validation:
- `status` must be one of the allowed enum values when provided.
- `adminNote` optional, max ~1000 chars.
- Return `404` if the suggestion does not exist.

Response (`200`): the updated suggestion object (same shape as list rows).

### `DELETE /admin/course-suggestions/:id` (optional)
Hard-delete a suggestion. Return `204` on success, `404` if not found. Include only if the admin UI needs delete.

## 4. Auth summary

| Endpoint | Auth |
|----------|------|
| `POST /courses/suggestions` | Public (optional Bearer → sets `userId`) |
| `GET /admin/course-suggestions` | Bearer, role `ADMIN` |
| `PATCH /admin/course-suggestions/:id` | Bearer, role `ADMIN` |
| `DELETE /admin/course-suggestions/:id` | Bearer, role `ADMIN` |

## 5. Acceptance checklist

- [ ] `CourseSuggestion` table created (independent of catalog tables) with `studentName`, `studentNumber`, `courseCode`
- [ ] `POST /courses/suggestions` accepts and persists all five free-text fields; works anonymously and while logged in (sets `userId` when authenticated)
- [ ] Input validation + trimming + light rate limiting on the public endpoint
- [ ] `GET /admin/course-suggestions` supports `status`, `search` (including new fields), `page`, `limit` and returns `user` when present
- [ ] `PATCH /admin/course-suggestions/:id` updates `status` / `adminNote`
- [ ] All `/admin/*` endpoints enforce `ADMIN` role server-side
