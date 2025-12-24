"use client";

import { useResumeStore } from "@/shared/store/resumeStore";
import BasicInfoForm from "./BasicInfoForm";
import ExperienceForm from "./ExperienceForm";

export default function ResumeForm() {
  const { editingTarget } = useResumeStore();

  return (
    <section className="flex h-full flex-col bg-white p-4">
      {editingTarget?.type === "basic" && <BasicInfoForm />}

      {editingTarget?.type === "experience" && (
        <ExperienceForm experienceId={editingTarget.experienceId} />
      )}
    </section>
  );
}
