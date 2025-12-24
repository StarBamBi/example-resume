import { create } from "zustand";
import { JobCatalog } from "@/entities/job-catalog/model/types";

interface Experience {
  id: string;
  title: string;
  period: string;
}

type EditingTarget =
  | { type: "basic" }
  | { type: "experience"; experienceId: string }
  | null;

interface ResumeState {
  /** 미리보기용 (2초 후 반영) */
  selectedPath: JobCatalog[];
  setSelectedPath: (path: JobCatalog[]) => void;

  /** 즉시 선택용 (트리 강조에 사용) */
  draftSelectedPath: JobCatalog[];
  setDraftSelectedPath: (path: JobCatalog[]) => void;

  content: string;
  setContent: (content: string) => void;

  experiences: Experience[];
  addExperience: () => void;
  removeExperience: (id: string) => void;
  updateExperience: (
    id: string,
    field: "title" | "period",
    value: string
  ) => void;
  editingTarget: EditingTarget;
  setEditingTarget: (target: EditingTarget) => void;

  resetResume: () => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  selectedPath: [],
  setSelectedPath: (path) => set({ selectedPath: path }),

  draftSelectedPath: [],
  setDraftSelectedPath: (path) => set({ draftSelectedPath: path }),

  content: "",
  setContent: (content) => set({ content }),

  experiences: [
    {
      id: crypto.randomUUID(),
      title: "",
      period: "",
    },
  ],

  addExperience: () => {
    set((state) => {
      if (state.experiences.length >= 3) {
        return state;
      }

      const newExperience = {
        id: crypto.randomUUID(),
        title: "",
        period: "",
      };

      return {
        experiences: [...state.experiences, newExperience],
        editingTarget: {
          type: "experience",
          experienceId: newExperience.id,
        },
      };
    });
  },
  removeExperience: (id) => {
    set((state) => {
      if (state.experiences.length <= 1) return state;

      const nextExperiences = state.experiences.filter((exp) => exp.id !== id);

      return {
        experiences: nextExperiences,
        editingTarget:
          state.editingTarget?.type === "experience" &&
          state.editingTarget.experienceId === id
            ? { type: "basic" }
            : state.editingTarget,
      };
    });
  },
  updateExperience: (id, field, value) => {
    set((state) => ({
      experiences: state.experiences.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              [field]: value,
            }
          : exp
      ),
    }));
  },
  editingTarget: { type: "basic" }, // 초기값: 기본정보
  setEditingTarget: (target) => set({ editingTarget: target }),
  resetResume: () =>
    set({
      selectedPath: [],
      draftSelectedPath: [],
      content: "",
      experiences: [
        {
          id: crypto.randomUUID(),
          title: "",
          period: "",
        },
      ],
      editingTarget: { type: "basic" },
    }),
}));
