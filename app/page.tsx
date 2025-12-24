"use client";

import ResumeForm from "@/features/edit-resume/ui/ResumeForm";
import ResumePreview from "@/features/preview-resume/ui/ResumePreview";
import ResumeHeader from "@/widgets/header/ui/ResumeHeader";

export default function Home() {
  return (
    <main className="h-screen flex flex-col">
      <ResumeHeader />
      <div className="grid h-full grid-cols-[1.5fr_1fr] bg-gray-300 pl-10">
        {/* 좌측: 미리보기 */}
        <ResumePreview />

        {/* 우측: 입력 영역 */}
        <ResumeForm />
      </div>
    </main>
  );
}
