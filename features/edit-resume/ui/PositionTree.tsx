"use client";

import { useEffect, useState } from "react";
import { JobCatalog } from "@/entities/job-catalog/model/types";
import { getRootJobCatalogs } from "@/entities/job-catalog/api/jobCatalogApi";
import PositionTreeItem from "./PositionTreeItem";
import { useResumeStore } from "@/shared/store/resumeStore";

export default function PositionTree() {
  const [rootCatalogs, setRootCatalogs] = useState<JobCatalog[]>([]);

  const { draftSelectedPath, setSelectedPath } = useResumeStore();

  useEffect(() => {
    getRootJobCatalogs().then((res) => {
      setRootCatalogs(res.root);
    });
  }, []);

  useEffect(() => {
    if (draftSelectedPath.length === 0) return;

    const timer = setTimeout(() => {
      setSelectedPath(draftSelectedPath);
    }, 2000);

    return () => clearTimeout(timer);
  }, [draftSelectedPath, setSelectedPath]);

  return (
    <div>
      <label className="mb-2 block text-sm font-medium">지원하는 포지션</label>

      <div className="max-h-56 overflow-y-auto rounded px-2">
        <ul className="space-y-1">
          {rootCatalogs.map((catalog) => (
            <PositionTreeItem
              key={catalog.id}
              catalog={catalog}
              depth={0}
              parentPath={[]}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
