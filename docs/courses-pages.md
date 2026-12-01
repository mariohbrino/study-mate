# Add courses pages with actions

## 1. Purpose

Courses define what a student is studying and are used to associate assignments and study sessions with a student. This task adds the pages and actions a student needs to list, view, create, edit, and delete their own courses.

## 2. Scope

In scope:

- Courses landing page with pagination and a grid/table layout switch.
- Course details page.
- Create, edit, and delete course actions.

Out of scope:

- Associating assignments or study sessions with a course (covered by their own tasks).
- Course fields other than `name` (see [course-model.md](./course-model.md)).

## 3. Course Data

A course has a `name` (required, trimmed, 1–255 characters) and belongs to the authenticated student. A student cannot have two courses with the same name. Validation is shared by all actions through `src/schemas/course.schema.ts`.

## 4. Pages

| Page            | Route                | Description                                                  |
| --------------- | -------------------- | ------------------------------------------------------------ |
| Courses landing | `/courses`           | Paginated list of the student's courses with a layout switch |
| Course details  | `/courses/[id]`      | Details of a single course with edit and delete actions      |
| Create course   | `/courses/new`       | Form to create a course                                      |
| Edit course     | `/courses/[id]/edit` | Form to edit a course, pre-filled with its current name      |

### 4.1 Courses landing page

- Lists only the courses that belong to the authenticated student.
- Provides a switch between a grid (card) view and a table view. Card view is the default.
- Paginates the list; the current page is reflected in the URL (e.g. `?page=2`) so it can be linked and survives a refresh. The selected layout is kept when changing pages.
- Each course links to its details page and exposes edit and delete actions.
- Has a "Create course" action linking to the create page.
- Shows an empty state with a call to create the first course when the student has none.
- Shows a loading state while data is fetched (`loading.tsx`).

### 4.2 Course details page

- Displays the course name and its created and last updated dates.
- Provides edit and delete actions.
- Shows a not-found page when the ID is invalid or the course does not belong to the authenticated student.
- Shows a loading state while data is fetched (`loading.tsx`).

## 5. Actions

Actions are server actions in `src/actions/course.action.ts`.

| Action         | Behavior                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| `storeCourse`  | Validates the name, creates the course for the authenticated student, redirects to `/courses`            |
| `updateCourse` | Validates the ID and name, updates the course only if it belongs to the student, redirects to `/courses` |
| `removeCourse` | Validates the ID, deletes the course only if it belongs to the student, redirects to `/courses`          |

All actions:

- Require an authenticated student and return an `Unauthorized.` message otherwise.
- Return field errors and the submitted values when validation fails, so forms can show errors without losing input.
- Revalidate `/courses` after a successful change.

Additional behavior:

- Delete asks for confirmation before the course is removed.
- Creating or renaming a course to a name the student already uses shows a field error instead of failing with a generic error.
- Forms disable the submit button while pending.

## 6. Implementation Notes

- Pages are server components by default; only interactive pieces (layout switch, delete confirmation, forms) are client components.
- Create the components in `src/components/courses/` (`CourseContent`, `CourseList`, `CourseTable`) with pagination and actions.
- Follow the theme tokens described in [theme.md](./theme.md); use Tailwind utilities only.

## 7. Acceptance Criteria

- A student sees only their own courses on `/courses` and can switch between card and table layouts.
- Pagination navigates between pages and keeps the layout selection.
- A student can create a course; it appears in the list after redirect.
- A student can open a course's details page, edit its name, and delete it after confirming.
- Invalid input (empty or over 255 characters) shows field errors and keeps the entered value.
- Duplicate course names for the same student are rejected with a clear message.
- Accessing, editing, or deleting another student's course is rejected.
- Unauthenticated requests to the actions are rejected.
