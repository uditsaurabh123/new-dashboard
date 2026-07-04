"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";

export default function TrainingPage() {
  const { state, dispatch } = useStore();
  const currentMemberId = state.members[0]?.id;

  return (
    <>
      <PageHeader eyebrow="Development" title="Training" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.training.map((course) => (
          <div key={course.id} className="panel rounded-xl p-5 flex flex-col gap-3">
            <h2 className="font-display text-[14.5px] text-ink">{course.title}</h2>
            <div className="flex flex-col gap-3">
              {course.lessons.map((lesson) => {
                const progress = state.trainingProgress.find(
                  (p) => p.lessonId === lesson.id && p.memberId === currentMemberId
                );
                const percent = progress?.percent ?? 0;
                return (
                  <div key={lesson.id}>
                    <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                      <span className="text-ink/90">{lesson.title}</span>
                      <span className="text-muted font-mono">{lesson.durationMins}m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${percent === 100 ? "bg-verify" : "bg-ai"}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-muted w-9 text-right">{percent}%</span>
                      {percent < 100 && (
                        <button
                          onClick={() =>
                            dispatch({
                              type: "UPDATE_LESSON_PROGRESS",
                              memberId: currentMemberId,
                              lessonId: lesson.id,
                              percent: Math.min(100, percent + 25),
                            })
                          }
                          className="text-[11px] text-ai border border-ai/25 bg-ai/10 rounded-md px-2 py-1 hover:bg-ai/20 transition-colors shrink-0"
                        >
                          +25%
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
