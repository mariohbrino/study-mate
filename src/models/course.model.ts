import { and, eq, getTableColumns, ilike, ne, sql } from "drizzle-orm";

import { courses } from "@/database/schema";
import type { Course } from "@/types/course.type";
import type { Database } from "@/types/database.type";
import type { PaginationResponse } from "@/types/pagination.type";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/utils/pagination.util";

export type CourseFilters = { name?: string };

export const createCourseModel = (db: Database) => {
  return {
    async get(
      studentId: string,
      page = DEFAULT_PAGE,
      limit = DEFAULT_PAGE_SIZE,
      query: CourseFilters = {},
    ): Promise<PaginationResponse> {
      const offset = (page - 1) * limit;

      const conditions = [];

      if (query.name) {
        conditions.push(ilike(courses.name, `%${query.name}%`));
      }

      const rows = await db
        .select({
          ...getTableColumns(courses),
          total: sql<number>`count(*) over()`.mapWith(Number),
        })
        .from(courses)
        .where(
          and(eq(courses.studentId, studentId), ...conditions.filter(Boolean)),
        )
        .limit(limit)
        .offset(offset);

      const total = rows[0]?.total ?? 0;

      const data = rows.map(({ total, ...meeting }) => {
        void total;
        return meeting;
      });

      return {
        data,
        previousPage: page > 1 ? page - 1 : null,
        nextPage: page * limit < total ? page + 1 : null,
        total,
        totalPages: Math.ceil(total / limit),
      };
    },

    async store(
      studentId: string,
      data: Omit<Course, "id" | "studentId" | "createdAt" | "updatedAt">,
    ) {
      const [course] = await db
        .insert(courses)
        .values({ ...data, studentId })
        .returning();

      return course;
    },

    async findByName(name: string, studentId: string, excludeId?: string) {
      const [course] = await db
        .select()
        .from(courses)
        .where(
          and(
            eq(courses.name, name),
            eq(courses.studentId, studentId),
            excludeId ? ne(courses.id, excludeId) : undefined,
          ),
        );

      return course ?? null;
    },

    async findById(id: string, studentId: string) {
      const [course] = await db
        .select()
        .from(courses)
        .where(and(eq(courses.id, id), eq(courses.studentId, studentId)));

      return course ?? null;
    },

    async findByStudentId(studentId: string) {
      const course = await db
        .select()
        .from(courses)
        .where(eq(courses.studentId, studentId));

      return course;
    },

    async update(studentId: string, id: string, data: Pick<Course, "name">) {
      const [course] = await db
        .update(courses)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(and(eq(courses.id, id), eq(courses.studentId, studentId)))
        .returning();

      return course ?? null;
    },

    async remove(studentId: string, id: string) {
      const [course] = await db
        .delete(courses)
        .where(and(eq(courses.id, id), eq(courses.studentId, studentId)))
        .returning();

      return course ?? null;
    },
  };
};
