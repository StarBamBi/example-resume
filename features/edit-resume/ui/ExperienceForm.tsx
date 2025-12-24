"use client";

import { useEffect, useState } from "react";
import { useResumeStore } from "@/shared/store/resumeStore";

export default function ExperienceForm({
  experienceId,
}: {
  experienceId: string;
}) {
  const { experiences, updateExperience } = useResumeStore();

  const experience = experiences.find((e) => e.id === experienceId);

  // ✅ draft 상태
  const [draftTitle, setDraftTitle] = useState(experience?.title ?? "");
  const [draftPeriod, setDraftPeriod] = useState(experience?.period ?? "");

  // ✅ experience 변경 시 draft 동기화
  useEffect(() => {
    if (!experience) return;

    setDraftTitle(experience.title);
    setDraftPeriod(experience.period);
  }, [experienceId]);

  // ✅ 제목 2초 debounce
  useEffect(() => {
    if (!experience) return;

    const timer = setTimeout(() => {
      updateExperience(experience.id, "title", draftTitle);
    }, 2000);

    return () => clearTimeout(timer);
  }, [draftTitle]);

  // ✅ 기간 2초 debounce
  useEffect(() => {
    if (!experience) return;

    const timer = setTimeout(() => {
      updateExperience(experience.id, "period", draftPeriod);
    }, 2000);

    return () => clearTimeout(timer);
  }, [draftPeriod]);

  if (!experience) return null;

  return (
    <>
      <h2 className="mb-4 text-lg font-semibold">직무 관련 경험 수정</h2>

      <label className="mb-1 text-sm">경험 제목</label>
      <input
        value={draftTitle}
        onChange={(e) => setDraftTitle(e.target.value)}
        className="mb-3 w-full rounded border px-3 py-2"
      />

      <label className="mb-1 text-sm">기간</label>
      <input
        value={draftPeriod}
        onChange={(e) => setDraftPeriod(e.target.value)}
        className="w-full rounded border px-3 py-2"
      />
    </>
  );
}
