"use client";

import { useState } from "react";
import { JobCatalog } from "@/entities/job-catalog/model/types";
import { getJobCatalogsByParentId } from "@/entities/job-catalog/api/jobCatalogApi";
import { useResumeStore } from "@/shared/store/resumeStore";

interface PositionTreeItemProps {
  catalog: JobCatalog;
  depth: number;
  parentPath: JobCatalog[];
}

export default function PositionTreeItem({
  catalog,
  depth,
  parentPath,
}: PositionTreeItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<JobCatalog[]>([]);
  const { draftSelectedPath, setDraftSelectedPath } = useResumeStore();

  /** 현재 노드까지의 전체 경로 */
  const currentPath = [...parentPath, catalog];

  /** 선택된 경로에 포함되어 있는지 여부 (상위까지 파란색 처리용) */
  const isSelected = draftSelectedPath.some((item) => item.id === catalog.id);

  /** 클릭 핸들러 */
  const handleClick = async () => {
    // ✅ leaf 노드만 선택 가능
    if (catalog.isLeaf) {
      setDraftSelectedPath(currentPath);
      return;
    }

    // ❌ leaf가 아니면 펼침/접힘
    if (!expanded && children.length === 0) {
      const res = await getJobCatalogsByParentId(catalog.id);
      setChildren(res.children);
    }

    setExpanded((prev) => !prev);
  };

  return (
    <li>
      <div
        onClick={handleClick}
        className={`
          flex cursor-pointer items-center rounded px-2 py-1 text-sm
          transition-colors
          ${isSelected ? "text-blue-500" : "hover:bg-gray-200"}
        `}
        style={{ paddingLeft: depth * 16 }}
      >
        {/* 디렉토리 아이콘 (중간 노드만) */}
        {!catalog.isLeaf && (
          <span className="mr-1 text-xs text-gray-500">
            {expanded ? "▾" : "▸"}
          </span>
        )}

        {catalog.name}
      </div>

      {/* 하위 노드 렌더링 */}
      {expanded && children.length > 0 && (
        <ul className="mt-1 space-y-1">
          {children.map((child) => (
            <PositionTreeItem
              key={child.id}
              catalog={child}
              depth={depth + 1}
              parentPath={currentPath}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
