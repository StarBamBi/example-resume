"use client";

import { useResumeStore } from "@/shared/store/resumeStore";
import Divider from "@/shared/ui/Divider";

export default function ResumePreview() {
  const {
    selectedPath,
    content,
    experiences,
    addExperience,
    removeExperience,
    setEditingTarget,
  } = useResumeStore();

  const positionLabel =
    selectedPath.length > 0
      ? selectedPath.map((p) => p.name).join(" > ")
      : "선택되지 않음";

  return (
    <section className="h-full space-y-6 px-16">
      {/* ===== 기본정보 ===== */}
      <div className="py-4">
        <h2 className="mb-3 text-lg font-semibold">기본정보</h2>

        <div
          onClick={() => setEditingTarget({ type: "basic" })}
          className="cursor-pointer rounded-sm bg-white p-4 hover:ring-2 hover:ring-blue-200"
        >
          <InfoRow
            label="지원하는 포지션"
            value={positionLabel}
            isPlaceholder={selectedPath.length === 0}
          />

          <div className="my-4 h-px bg-gray-200" />

          <InfoRow
            label="간단한 자기소개"
            value={content || "입력된 자기소개가 없습니다."}
            isPlaceholder={!content}
            multiline
          />
        </div>
      </div>

      {/* ===== 직무 관련 경험 ===== */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">직무 관련 경험</h2>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              onClick={() =>
                setEditingTarget({
                  type: "experience",
                  experienceId: exp.id,
                })
              }
              className="cursor-pointer rounded-sm bg-white p-4 hover:ring-2 hover:ring-blue-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  관련 경험 {index + 1}
                </span>

                {/* ✅ 1개일 때 삭제 불가 */}
                {experiences.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExperience(exp.id)}
                    className="text-xs text-gray-600 bg-gray-200 py-1 px-2 rounded hover:cursor-pointer hover:opacity-80"
                  >
                    삭제
                  </button>
                )}
              </div>
              <Divider />
              <InfoRow
                label="제목"
                value={experiences[index].title || ""}
                isPlaceholder={!content}
                multiline
              />

              <Divider />
              <InfoRow
                label="기간"
                value={experiences[index].period || ""}
                isPlaceholder={!content}
                multiline
              />
            </div>
          ))}
        </div>
        {/* ✅ 최대 3개일 때 숨김 */}
        {experiences.length < 3 && (
          <button
            type="button"
            onClick={addExperience}
            className="
      mt-4 w-full rounded-sm
      bg-blue-500 py-3
      text-center text-sm font-medium text-white
      hover:opacity-90 cursor-pointer
    "
          >
            추가
          </button>
        )}
      </div>
    </section>
  );
}

/* ---------- 내부 컴포넌트 ---------- */

function InfoRow({
  label,
  value,
  isPlaceholder = false,
  multiline = false,
}: {
  label: string;
  value: string;
  isPlaceholder?: boolean;
  multiline?: boolean;
}) {
  return (
    <div className="grid grid-cols-[160px_1fr] gap-4">
      {/* 좌측 라벨 */}
      <div className="text-sm font-medium text-gray-600">{label}</div>

      {/* 우측 값 */}
      <div
        className={`min-w-0 text-sm ${
          isPlaceholder ? "text-gray-400" : "text-gray-900"
        } ${multiline ? "whitespace-pre-wrap break-words" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}
