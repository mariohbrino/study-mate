import {
  FilterBar,
  FilterField,
  FilterInput,
  FilterSelect,
} from "@/components/ui/FilterControls";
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
    <form action="/assignments" method="get">
      <FilterBar className="sm:grid-cols-2 lg:grid-cols-5">
        <FilterField label="Search">
          <FilterInput
            type="search"
            name="q"
            defaultValue={filters.q}
            placeholder="Title or description"
          />
        </FilterField>
        <FilterField label="Course">
          <FilterSelect name="courseId" defaultValue={filters.courseId ?? ""}>
            <option value="">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </FilterSelect>
        </FilterField>
        <FilterField label="Status">
          <FilterSelect name="status" defaultValue={filters.status ?? ""}>
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </FilterSelect>
        </FilterField>
        <FilterField label="Due date">
          <FilterInput
            type="date"
            name="dueDate"
            defaultValue={filters.dueDate}
          />
        </FilterField>
        <div className="flex items-end gap-2">
          <input type="hidden" name="view" value={filters.view} />
          <button
            type="submit"
            className="bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-ring inline-flex items-center rounded-full border border-transparent px-4 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            Apply filters
          </button>
        </div>
      </FilterBar>
    </form>
  );
};
