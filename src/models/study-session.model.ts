import {
  and,
  asc,
  eq,
  getTableColumns,
  gte,
  ilike,
  lt,
  or,
  sql,
} from "drizzle-orm";

import * as tables from "@/database/schema";
import type { Database } from "@/types/database.type";
import type { PaginationResponse } from "@/types/pagination.type";
import type {
  StoreStudySessionInput,
  StudySession,
  UpdateStudySessionInput,
} from "@/types/study-session.type";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/utils/pagination.util";

export type StudySessionFilters = {
  search?: string;
  assignmentId?: string;
  status?: StudySession["status"];
  date?: string;
};

const getUtcDateForTimezone = (date: string, timeZone: string): Date => {
  const [year, month, day] = date.split("-").map(Number);
  const targetUtc = Date.UTC(year, month - 1, day);
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  let timestamp = targetUtc;
  for (let iteration = 0; iteration < 2; iteration += 1) {
    const parts = Object.fromEntries(
      formatter
        .formatToParts(new Date(timestamp))
        .filter(({ type }) => type !== "literal")
        .map(({ type, value }) => [type, Number(value)]),
    );
    const representedUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    );
    timestamp = targetUtc - (representedUtc - timestamp);
  }

  return new Date(timestamp);
};

const getNextDate = (date: string): string => {
  const [year, month, day] = date.split("-").map(Number);
  const nextDate = new Date(Date.UTC(year, month - 1, day + 1));
  return nextDate.toISOString().slice(0, 10);
};

export const createStudySessionModel = (db: Database) => {
  return {
    async get(
      studentId: string,
      page = DEFAULT_PAGE,
      limit = DEFAULT_PAGE_SIZE,
      filters: StudySessionFilters = {},
      timeZone = "UTC",
    ): Promise<PaginationResponse<StudySession>> {
      const conditions = [eq(tables.studySessions.studentId, studentId)];

      if (filters.search) {
        conditions.push(
          or(
            ilike(tables.studySessions.title, `%${filters.search}%`),
            ilike(tables.studySessions.subject, `%${filters.search}%`),
          )!,
        );
      }

      if (filters.assignmentId) {
        conditions.push(
          eq(tables.studySessions.assignmentId, filters.assignmentId),
        );
      }

      if (filters.status) {
        conditions.push(eq(tables.studySessions.status, filters.status));
      }

      if (filters.date) {
        const start = getUtcDateForTimezone(filters.date, timeZone);
        const end = getUtcDateForTimezone(getNextDate(filters.date), timeZone);
        conditions.push(
          gte(tables.studySessions.scheduledAt, start),
          lt(tables.studySessions.scheduledAt, end),
        );
      }

      const where = and(...conditions);
      const [{ total }] = await db
        .select({ total: sql<number>`count(*)`.mapWith(Number) })
        .from(tables.studySessions)
        .where(where);
      const offset = (page - 1) * limit;
      const data = await db
        .select()
        .from(tables.studySessions)
        .where(where)
        .orderBy(asc(tables.studySessions.scheduledAt))
        .limit(limit)
        .offset(offset);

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
      data: Omit<StoreStudySessionInput, "studentId">,
    ) {
      const [studySession] = await db
        .insert(tables.studySessions)
        .values({ ...data, studentId })
        .returning({ ...getTableColumns(tables.studySessions) });

      return studySession;
    },

    async findById(id: string, studentId: string) {
      const [studySession] = await db
        .select()
        .from(tables.studySessions)
        .where(
          and(
            eq(tables.studySessions.id, id),
            eq(tables.studySessions.studentId, studentId),
          ),
        );

      return studySession ?? null;
    },

    async update(id: string, studentId: string, data: UpdateStudySessionInput) {
      const [studySession] = await db
        .update(tables.studySessions)
        .set({ ...data, updatedAt: new Date() })
        .where(
          and(
            eq(tables.studySessions.id, id),
            eq(tables.studySessions.studentId, studentId),
          ),
        )
        .returning({ ...getTableColumns(tables.studySessions) });

      return studySession ?? null;
    },

    async remove(id: string, studentId: string) {
      const [studySession] = await db
        .delete(tables.studySessions)
        .where(
          and(
            eq(tables.studySessions.id, id),
            eq(tables.studySessions.studentId, studentId),
          ),
        )
        .returning({ ...getTableColumns(tables.studySessions) });

      return studySession ?? null;
    },
  };
};
