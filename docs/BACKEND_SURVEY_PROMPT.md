# BACKEND PROMPT — Student Survey System (isolated from course universities)

Build a **new, separate survey system** for the Hosny platform. It must **not** reuse or modify the existing course `University` / `Field` (department) tables or endpoints used by All Courses filters, teacher course creation, or `GET /student/universities`. The frontend student dashboard will call only the new `/student/survey/*` endpoints.

## 1. Data model

Create dedicated tables (names can vary; keep the concepts):

### `SurveyUniversity`
- `id` (UUID)
- `name` (string, Arabic name)
- `fallbackImageUrl` (string, nullable) — used when a department has no image
- `isActive` (boolean, default true)
- `sortOrder` (int, optional)
- `createdAt`, `updatedAt`

### `SurveyDepartment`
- `id` (UUID)
- `surveyUniversityId` (FK → SurveyUniversity)
- `name` (string, Arabic name)
- `imageUrl` (string, nullable) — department-specific character image
- `isActive` (boolean, default true)
- `sortOrder` (int, optional)
- `createdAt`, `updatedAt`

### `StudentSurveyResponse` (one row per student; upsert on resubmit if you allow retakes, otherwise reject duplicates)
- `id` (UUID)
- `studentId` (FK → User/Student, unique)
- `gender` (enum: `MALE`, `FEMALE`)
- `surveyUniversityId` (FK)
- `surveyDepartmentId` (FK)
- `characterImageUrl` (string, nullable) — **resolved at submit time** and stored for fast reads
- `completedAt` (datetime)
- `createdAt`, `updatedAt`

### Image resolution rule (server-side on submit)
1. If selected department `imageUrl` is set → use it
2. Else use selected university `fallbackImageUrl`
3. Else `null`

Store the resolved URL in `StudentSurveyResponse.characterImageUrl`.

### Extend student user / `GET /auth/me` response with:
```json
{
  "surveyCompleted": true,
  "surveyCharacterImageUrl": "https://...",
  "surveyGender": "MALE",
  "surveyUniversity": { "id": "...", "name": "..." },
  "surveyDepartment": { "id": "...", "name": "..." }
}
```
When survey not completed: `surveyCompleted: false`, other survey fields null/omitted.

Do **not** write survey university/department IDs into existing `universityId` / `fieldId` profile fields.

## 2. Student endpoints (authenticated, role: STUDENT)

### `GET /student/survey/universities`
- Returns only `isActive = true` universities
- Response:
```json
{
  "universities": [
    { "id": "uuid", "name": "جامعة ...", "fallbackImageUrl": "https://..." }
  ],
  "total": 1
}
```

### `GET /student/survey/universities/:universityId/departments`
- Validate university exists and is active
- Returns only active departments for that university
- Response:
```json
{
  "departments": [
    { "id": "uuid", "name": "قسم ...", "imageUrl": "https://...", "surveyUniversityId": "uuid" }
  ],
  "total": 1
}
```

### `POST /student/survey/submit`
- Body:
```json
{
  "gender": "MALE",
  "surveyUniversityId": "uuid",
  "surveyDepartmentId": "uuid"
}
```
- Validate: gender is MALE or FEMALE; university and department exist, are active, and department belongs to university
- Create/update `StudentSurveyResponse`
- Set `surveyCompleted = true` on student
- Response:
```json
{
  "message": "Survey submitted successfully",
  "surveyCompleted": true,
  "characterImageUrl": "https://...",
  "gender": "MALE",
  "surveyUniversity": { "id": "...", "name": "..." },
  "surveyDepartment": { "id": "...", "name": "..." }
}
```
- If already completed: return 409 or allow idempotent resubmit (pick one; frontend expects single completion flow)

## 3. Admin endpoints (authenticated, role: ADMIN)

New **Survey** section in admin API — CRUD for survey universities and departments, plus results export.

### Survey universities CRUD
- `GET /admin/survey/universities` — list all (include inactive)
- `POST /admin/survey/universities` — create `{ name, fallbackImageUrl?, isActive?, sortOrder? }`
- `PATCH /admin/survey/universities/:id` — update name, fallback image, active flag, sort order
- `DELETE /admin/survey/universities/:id` — soft-delete or hard-delete (prefer soft via `isActive`)

### Survey departments CRUD
- `GET /admin/survey/universities/:universityId/departments` — list all for university
- `POST /admin/survey/departments` — create `{ surveyUniversityId, name, imageUrl?, isActive?, sortOrder? }`
- `PATCH /admin/survey/departments/:id` — update
- `DELETE /admin/survey/departments/:id`

### Image upload
Support admin upload for `fallbackImageUrl` (university) and `imageUrl` (department) via existing file storage pattern (S3/local). Return public or signed URL stored on the record.

### Survey results (admin only)
- `GET /admin/survey/results` — paginated list of all `StudentSurveyResponse` joined with student profile data:
  - Student: full name, email, phone number
  - Enrolled courses: course title(s) at time of export (or current enrollments)
  - Survey: gender, university name, department name, character image URL, completedAt
- Query params: `search`, `page`, `limit`, optional filters by university/department/date range

### PDF export (admin only — not exposed to students)
- `GET /admin/survey/results/export.pdf`
- Generates a PDF report with **full survey results detail** for all (or filtered) responses
- Columns per row:
  - Student name
  - Email
  - Phone number
  - Enrolled course(s)
  - Survey gender
  - Survey university
  - Survey department
  - Character image URL (or omit if not useful in PDF)
  - Survey completed at (datetime)
- Use server-side PDF generation (e.g. Puppeteer, pdfkit, or existing stack pattern)
- `Content-Type: application/pdf`, `Content-Disposition: attachment; filename="survey-results-YYYY-MM-DD.pdf"`
- Admin-only authorization middleware

## 4. Constraints

- **Zero changes** to existing course university/field endpoints (`/courses/universities`, `/student/universities`, `/teacher/universities`) or All Courses filter behavior
- Survey data is read/write only through `/student/survey/*` and `/admin/survey/*`
- Existing `PUT /student/profile` gender/universityId/fieldId can remain for legacy but is no longer used by the dashboard survey flow

## 5. Migration / rollout

- Existing students with `gender` set but no survey response should see the new 3-step survey (`surveyCompleted: false`)
- Do not auto-migrate old `universityId`/`fieldId` into survey tables

## 6. Acceptance criteria

- Student completes 3-step survey; sidebar shows resolved character image and `surveyCompleted: true`
- Department image overrides university fallback image
- Admin can CRUD survey universities/departments with images independently of course catalog
- Admin can download PDF with student + enrollment + survey details
- Course catalog filters unaffected
