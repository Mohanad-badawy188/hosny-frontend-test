# Admin panel — Course Suggestions inbox (design + wiring handoff)

**Audience:** Admin-panel frontend engineers
**Related backend spec:** [`docs/BACKEND_COURSE_SUGGESTIONS.md`](BACKEND_COURSE_SUGGESTIONS.md)
**Scope:** Add an admin view that lists and manages the course suggestions submitted from the `/all-courses` "اقترح مادة" popup.

---

## 1. Scope and non-goals

### Do build
- A "اقتراحات المواد" (Course Suggestions) section in the admin panel
- A table of suggestions with status filtering, search, and pagination
- Actions to change a suggestion's status and add an internal note

### Do not change
- The existing catalog (`Course` / `University` / `Field`) tables or their admin flows
- The public `/all-courses` card/popup (already implemented on the platform)
- Auth/session handling and existing admin routes unrelated to this feature

---

## 2. Where it goes

Two acceptable placements — pick one to match the current admin structure:

1. **New section inside** [`app/admin/dashboard/page.tsx`](../app/admin/dashboard/page.tsx) — add a "اقتراحات المواد" block/tab alongside the existing students table. Preferred if the dashboard stays the single hub.
2. **Dedicated route** `app/admin/course-suggestions/page.tsx` — a standalone page linked from the dashboard. Preferred if the list is expected to grow.

Match the existing admin page conventions: `"use client"`, `dir="rtl"`, inline header (logo + title + logout), `max-w-7xl` content container.

---

## 3. Stack / reuse

| Piece | Reuse from |
|-------|-----------|
| Table primitives | [`components/ui/table.tsx`](../components/ui/table.tsx) (`Table`, `TableHeader`, `TableRow`, `TableCell`) |
| Reference table style | [`components/teacher/VouchersTable.tsx`](../components/teacher/VouchersTable.tsx) and the students `<table>` in [`app/admin/dashboard/page.tsx`](../app/admin/dashboard/page.tsx) |
| Tabs (status filter) | `Tabs` / `TabsList` / `TabsTrigger` from `components/ui/tabs` (as used for courses/teachers in the dashboard) |
| Status badge | [`components/ui/badge.tsx`](../components/ui/badge.tsx) |
| Modal (note + status) | shadcn `Dialog` pattern, see [`components/modals/LoginPromptModal.tsx`](../components/modals/LoginPromptModal.tsx) |
| Toasts | `react-toastify` (already used across the app) |

Brand tokens already used in admin tables: gradient header `from-[#c44c6b] to-[#ad445f]`, accent `#873b6f`.

---

## 4. Layout blueprint

```
Section: "اقتراحات المواد"
├── Header row: title + total count
├── Toolbar
│   ├── Status tabs: الكل | قيد الانتظار | تمت المراجعة | تم التنفيذ | مرفوض
│   └── Search input (course name / university / student / code)
├── Table
│   ├── الصفوف (rows):
│   │   المادة | رمز المادة | الجامعة | اسم الطالب | رقم الطالب | الحساب | الحالة | التاريخ | إجراءات
│   └── Empty state: "لا توجد اقتراحات"
├── Pagination (السابق / التالي + page info)
└── Manage dialog (per row): change status + admin note
```

### Column mapping
| Column (Arabic) | Field |
|-----------------|-------|
| المادة | `courseName` |
| رمز المادة | `courseCode` |
| الجامعة | `university` |
| اسم الطالب | `studentName` |
| رقم الطالب | `studentNumber` |
| الحساب | `user.name` / `user.email`, or "زائر" when `userId` is null |
| الحالة | `status` badge |
| التاريخ | `createdAt` (formatted) |
| إجراءات | open manage dialog |

### Status badge colors (suggested)
| status | Arabic label | tone |
|--------|--------------|------|
| `PENDING` | قيد الانتظار | amber |
| `REVIEWED` | تمت المراجعة | blue |
| `DONE` | تم التنفيذ | green |
| `REJECTED` | مرفوض | red/gray |

---

## 5. Data wiring

Add a server action file `server-actions/admin-course-suggestions.ts` (mirror the shape of existing admin actions, e.g. [`server-actions/announcement.ts`](../server-actions/announcement.ts)) using the shared `api` helper. Note: `api.put` sends HTTP PATCH in this codebase.

```ts
// GET /admin/course-suggestions?status=&search=&page=&limit=
export async function getCourseSuggestions(params?: {
  status?: string; search?: string; page?: number; limit?: number;
}) { /* api.get(...) */ }

// PATCH /admin/course-suggestions/:id
export async function updateCourseSuggestion(
  id: string,
  data: { status?: string; adminNote?: string }
) { /* api.put(`/admin/course-suggestions/${id}`, data) */ }
```

Types can be imported from [`types/course-suggestion.ts`](../types/course-suggestion.ts) (`CourseSuggestion`, `CourseSuggestionStatus`).

### Interactions
- On mount and whenever the status tab / search / page changes → refetch list.
- Debounce search (~300ms).
- Manage dialog: select new status + optional note → call `updateCourseSuggestion` → on success, toast + update the row in place (or refetch).
- Show a loading state during fetch and a clear empty state.

---

## 6. Design-only skeleton (reference)

```tsx
<section dir="rtl" className="max-w-7xl mx-auto">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold">اقتراحات المواد</h2>
    <span className="text-gray-500">الإجمالي: {total}</span>
  </div>

  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
    <Tabs value={status} onValueChange={setStatus}>
      <TabsList>
        <TabsTrigger value="ALL">الكل</TabsTrigger>
        <TabsTrigger value="PENDING">قيد الانتظار</TabsTrigger>
        <TabsTrigger value="REVIEWED">تمت المراجعة</TabsTrigger>
        <TabsTrigger value="DONE">تم التنفيذ</TabsTrigger>
        <TabsTrigger value="REJECTED">مرفوض</TabsTrigger>
      </TabsList>
    </Tabs>
    <Input placeholder="ابحث باسم المادة أو الرمز أو الطالب أو الجامعة" value={search}
           onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
  </div>

  <div className="rounded-lg border overflow-hidden">
    <Table>
      <TableHeader className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f]">
        <TableRow>
          <TableCell>المادة</TableCell>
          <TableCell>رمز المادة</TableCell>
          <TableCell>الجامعة</TableCell>
          <TableCell>اسم الطالب</TableCell>
          <TableCell>رقم الطالب</TableCell>
          <TableCell>الحساب</TableCell>
          <TableCell>الحالة</TableCell>
          <TableCell>التاريخ</TableCell>
          <TableCell>إجراءات</TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((s) => (
          <TableRow key={s.id}>
            <TableCell>{s.courseName}</TableCell>
            <TableCell>{s.courseCode}</TableCell>
            <TableCell>{s.university}</TableCell>
            <TableCell>{s.studentName}</TableCell>
            <TableCell>{s.studentNumber}</TableCell>
            <TableCell>{s.user?.name ?? "زائر"}</TableCell>
            <TableCell><StatusBadge status={s.status} /></TableCell>
            <TableCell>{formatDate(s.createdAt)}</TableCell>
            <TableCell>
              <Button variant="outline" onClick={() => openManage(s)}>إدارة</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
</section>
```

---

## 7. Acceptance checklist

- [ ] "اقتراحات المواد" section/route added and reachable by an ADMIN
- [ ] Table shows course name, course code, university, student name, student number, account (or "زائر"), status, date
- [ ] Status tabs filter the list; search matches course name / code / university / student name / student number
- [ ] Pagination works (page + limit) and reflects `total`
- [ ] Manage dialog updates `status` and `adminNote` via `PATCH /admin/course-suggestions/:id`
- [ ] Success/error toasts; loading and empty states handled
- [ ] Only ADMIN can reach the page (route guarded) and the backend enforces the role

---

## 8. Copy-paste agent prompt

> Implement a "اقتراحات المواد" (Course Suggestions) admin view for the Hosny platform following `docs/ADMIN_COURSE_SUGGESTIONS_HANDOFF.md`. Add it as a new section in `app/admin/dashboard/page.tsx`. Create `server-actions/admin-course-suggestions.ts` with `getCourseSuggestions` (`GET /admin/course-suggestions` with `status`, `search`, `page`, `limit`) and `updateCourseSuggestion` (`PATCH /admin/course-suggestions/:id` with `status` / `adminNote`) using the shared `api` helper, reusing types from `types/course-suggestion.ts`. Build an RTL table with `components/ui/table.tsx` styled like the students table, showing courseName, courseCode, university, studentName, studentNumber, account user, status, and date. Add status tabs, a debounced search input, pagination, status badges, and a manage dialog to change status and add a note. Use `react-toastify` for feedback and handle loading/empty states.
