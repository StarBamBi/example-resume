import { JobCatalog } from "./types";

export const jobCatalogs: JobCatalog[] = [
  /** =====================
   * Root (회사)
   ====================== */
  {
    id: "toss-core",
    name: "토스코어",
    parentId: null,
    isLeaf: false,
  },
  {
    id: "toss-bank",
    name: "토스뱅크",
    parentId: null,
    isLeaf: false,
  },
  {
    id: "toss-securities",
    name: "토스증권",
    parentId: null,
    isLeaf: false,
  },

  /** =====================
   * 1 depth - 엔지니어링
   ====================== */
  {
    id: "toss-core-eng",
    name: "엔지니어링",
    parentId: "toss-core",
    isLeaf: false,
  },
  {
    id: "toss-bank-eng",
    name: "엔지니어링",
    parentId: "toss-bank",
    isLeaf: false,
  },
  {
    id: "toss-securities-eng",
    name: "엔지니어링",
    parentId: "toss-securities",
    isLeaf: false,
  },

  /** =====================
   * 2 depth - 직무 그룹
   ====================== */
  // toss core
  {
    id: "core-frontend",
    name: "프론트엔드",
    parentId: "toss-core-eng",
    isLeaf: false,
  },
  {
    id: "core-backend",
    name: "서버",
    parentId: "toss-core-eng",
    isLeaf: false,
  },
  {
    id: "core-infra",
    name: "인프라",
    parentId: "toss-core-eng",
    isLeaf: false,
  },

  // toss bank
  {
    id: "bank-frontend",
    name: "프론트엔드",
    parentId: "toss-bank-eng",
    isLeaf: false,
  },

  // toss securities
  {
    id: "securities-frontend",
    name: "프론트엔드",
    parentId: "toss-securities-eng",
    isLeaf: false,
  },

  /** =====================
   * 3 depth - 실제 선택 가능한 포지션 (leaf)
   ====================== */
  // core frontend
  {
    id: "core-fe-desktop",
    name: "Desktop frontend developer",
    parentId: "core-frontend",
    isLeaf: true,
  },
  {
    id: "core-fe-mobile",
    name: "Mobile frontend developer",
    parentId: "core-frontend",
    isLeaf: true,
  },

  // core backend
  {
    id: "core-be-server",
    name: "Backend developer",
    parentId: "core-backend",
    isLeaf: true,
  },

  // core infra
  {
    id: "core-infra-engineer",
    name: "Infra engineer",
    parentId: "core-infra",
    isLeaf: true,
  },

  // bank frontend
  {
    id: "bank-fe-mobile",
    name: "Mobile frontend developer",
    parentId: "bank-frontend",
    isLeaf: true,
  },

  // securities frontend
  {
    id: "securities-fe-desktop",
    name: "Desktop frontend developer",
    parentId: "securities-frontend",
    isLeaf: true,
  },
];
