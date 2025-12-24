"use client";

import { useEffect, useState } from "react";
import PositionTree from "./PositionTree";
import { useResumeStore } from "@/shared/store/resumeStore";

const MAX_LENGTH = 300;
const ERROR_MESSAGE = `${MAX_LENGTH}자 이내로 입력해 주세요.`;
const DEBOUNCE_DELAY = 2000;

export default function BasicInfoForm() {
  const { content, setContent } = useResumeStore();

  // ✅ 입력 즉시 반영되는 draft 상태
  const [draftContent, setDraftContent] = useState(content);

  // ✅ 미리보기 반영용 debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setContent(draftContent);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [draftContent, setContent]);

  const isOverLimit = draftContent.length > MAX_LENGTH;

  return (
    <>
      <h2 className="mb-3 text-lg font-semibold">기본정보</h2>

      <PositionTree />

      <div className="my-4 h-px bg-gray-200" />

      <label className="mb-2 text-sm font-medium">간단한 자기소개</label>

      <textarea
        value={draftContent}
        onChange={(e) => setDraftContent(e.target.value)}
        placeholder="자기소개를 입력해 주세요."
        className={`resize-none rounded border p-3 text-sm min-h-[240px]
          ${isOverLimit ? "border-red-500" : "border-gray-300"}
        `}
      />

      {/* ✅ 하단 상태 영역 */}
      <div className="mt-1 flex justify-between text-xs">
        {/* 왼쪽: 에러 메시지 (공간 고정) */}
        <span
          className={`text-red-500 ${isOverLimit ? "visible" : "invisible"}`}
        >
          {ERROR_MESSAGE}
        </span>

        {/* 오른쪽: 글자 수 */}
        <span className={`${isOverLimit ? "text-red-500" : "text-gray-500"}`}>
          {draftContent.length}/{MAX_LENGTH}자
        </span>
      </div>
    </>
  );
}
