import { AssignmentStatus } from "@/types/assignment.type";
import { Course } from "@/types/course.type";

type AssignmentSearchProps = {
  courses: Course[];
  filters: {
    q: string;
    courseId?: string;
    status?: AssignmentStatus;
    dueDate?: string;
    view?: string;
  };
};

export const AssignmentFilter = ({
  filters,
  courses,
}: AssignmentSearchProps) => {
  return (
    <form
      action="/assignments"
      method="get"
      className="bg-card border-border grid gap-3 rounded-lg border p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
    >
      <label className="flex flex-col gap-1 text-sm font-medium">
        Search
        <input
          type="search"
          name="q"
          defaultValue={filters.q}
          placeholder="Title or description"
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Course
        <select
          name="courseId"
          defaultValue={filters.courseId ?? ""}
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
        >
          <option value="">All courses</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Status
        <select
          name="status"
          defaultValue={filters.status ?? ""}
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Due date
        <input
          type="date"
          name="dueDate"
          defaultValue={filters.dueDate}
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
        />
      </label>
      <div className="flex items-end gap-2">
        <input type="hidden" name="view" value={filters.view} />
        <button
          type="submit"
          className="bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-ring inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          Apply filters
        </button>
      </div>
    </form>
  );
};
