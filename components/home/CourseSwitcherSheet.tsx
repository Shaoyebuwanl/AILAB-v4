import type { CourseId, MockCourse } from "@/lib/mockCourses";

type CourseSwitcherSheetProps = {
  courses: MockCourse[];
  selectedCourseId: CourseId;
  onSelectCourse: (courseId: CourseId) => void;
  onClose: () => void;
};

export default function CourseSwitcherSheet({
  courses,
  selectedCourseId,
  onSelectCourse,
  onClose,
}: CourseSwitcherSheetProps) {
  return (
    <div className="absolute inset-0 z-20 flex items-end rounded-[32px] bg-[rgba(15,23,42,0.26)]">
      <button
        type="button"
        aria-label="Close course switcher"
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="relative w-full rounded-t-[28px] bg-white px-4 pt-4 pb-5 shadow-[0_-10px_30px_rgba(15,23,42,0.12)]">
        <div className="mx-auto h-1.5 w-12 rounded-full bg-[#e2e8f0]" />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#94a3b8]">
          Switch Course
        </p>
        <h2 className="mt-1 text-lg font-extrabold text-[#0f172a]">
          Pick your AI skill track
        </h2>

        <div className="mt-4 space-y-3">
          {courses.map((course) => {
            const selected = course.id === selectedCourseId;

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course.id)}
                className={`w-full rounded-[22px] border px-4 py-4 text-left transition ${
                  selected
                    ? "border-[#c4b5fd] bg-[#f5f3ff]"
                    : "border-[#e2e8f0] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#334155]">
                      {course.title}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      {course.chapter.stageLabel}
                    </p>
                  </div>
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                      selected
                        ? "bg-[#7c3aed] text-white"
                        : "bg-[#f1f5f9] text-[#94a3b8]"
                    }`}
                  >
                    {selected ? "ON" : "GO"}
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#475569]">
                  {course.chapter.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
