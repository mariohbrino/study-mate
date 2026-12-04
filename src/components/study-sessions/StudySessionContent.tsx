"use client";

import { StudySessionFilter } from "@/components/study-sessions/StudySessionFilter";
import StudySessionList from "@/components/study-sessions/StudySessionList";
import StudySessionTable from "@/components/study-sessions/StudySessionTable";
import { ViewMode } from "@/components/ui/ViewMode";
import type { DisplayMode } from "@/types/display-mode.type";
import type { StudySession } from "@/types/study-session.type";

type StudySessionContentProps = {
  sessions: StudySession[];
  assignments: { id: string; title: string }[];
  viewMode: DisplayMode;
};

export default function StudySessionContent({
  sessions,
  assignments,
  viewMode,
}: StudySessionContentProps) {
  return (
    <div className="flex flex-col gap-4">
      <StudySessionFilter assignments={assignments} />
      <ViewMode viewMode={viewMode} />

      {viewMode === "list" ? (
        <StudySessionList sessions={sessions} />
      ) : (
        <StudySessionTable sessions={sessions} />
      )}
    </div>
  );
}
