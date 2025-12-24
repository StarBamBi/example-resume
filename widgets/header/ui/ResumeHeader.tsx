"use client";

import { useState } from "react";
import { useResumeStore } from "@/shared/store/resumeStore";

import { submitResume } from "@/entities/resume/api/submitResume";
import Toast from "@/shared/ui/Toast";
import { ConfirmDialog } from "@/shared/ui/ConfirmDialog";

export default function ResumeHeader() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const { selectedPath, content, experiences, resetResume } = useResumeStore();

  const validateSubmit = () => {
    if (selectedPath.length === 0) {
      return "지원하는 포지션을 선택해 주세요.";
    }

    if (!content.trim()) {
      return "간단한 자기소개를 입력해 주세요.";
    }

    if (content.length > 300) {
      return "자기소개는 300자 이내로 입력해 주세요.";
    }

    const validExperiences = experiences.filter(
      (e) => e.title.trim() && e.period.trim()
    );

    if (validExperiences.length === 0) {
      return "직무 관련 경험을 최소 1개 이상 작성해 주세요.";
    }

    return null;
  };

  const handleClickSubmit = () => {
    const errorMessage = validateSubmit();

    if (errorMessage) {
      setToastMessage(errorMessage);
      setShowToast(true);

      setTimeout(() => setShowToast(false), 2000);
      return;
    }

    setOpen(true);
  };

  const handleSubmit = async () => {
    if (selectedPath.length === 0) return;

    setSubmitting(true);

    const jobCatalogId = selectedPath[selectedPath.length - 1].id;

    await submitResume({
      jobCatalogId,
      shortIntroduction: content,
      relatedExperiences: experiences.map((e) => ({
        title: e.title,
        period: e.period,
      })),
    });

    setSubmitting(false);
    setOpen(false);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
      resetResume();
    }, 2000);
  };

  return (
    <>
      <header className="flex items-center gap-4 p-6">
        <h1 className="text-lg font-semibold">신규 지원하기</h1>

        <button
          onClick={handleClickSubmit}
          disabled={submitting}
          className="cursor-pointer rounded-sm bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
        >
          제출하기
        </button>
      </header>

      <ConfirmDialog
        open={open}
        title="지원서를 제출할까요?"
        description="지원서를 제출하면 더이상 수정할 수 없어요."
        confirmText="제출"
        cancelText="취소"
        loading={submitting}
        onConfirm={handleSubmit}
        onCancel={() => setOpen(false)}
      />

      <Toast open={showToast} message={toastMessage} />
    </>
  );
}
