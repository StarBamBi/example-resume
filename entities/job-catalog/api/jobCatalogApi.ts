import {
  RootCatalogResponse,
  JobCatalogResponse,
  ChildrenCatalogResponse,
} from "../model/types";
import { jobCatalogs } from "../model/mockData";

/**
 * GET /api/job-catalogs/root
 */
export async function getRootJobCatalogs(): Promise<RootCatalogResponse> {
  return {
    root: jobCatalogs.filter((catalog) => catalog.parentId === null),
  };
}

/**
 * GET /api/job-catalogs/{catalogId}
 */
export async function getJobCatalogById(
  catalogId: string
): Promise<JobCatalogResponse> {
  const catalog = jobCatalogs.find((item) => item.id === catalogId);

  if (!catalog) {
    throw new Error("Job catalog not found");
  }

  return {
    jobCatalog: catalog,
  };
}

/**
 * GET /api/job-catalogs/by-parent-id/{parentId}
 */
export async function getJobCatalogsByParentId(
  parentId: string
): Promise<ChildrenCatalogResponse> {
  return {
    parentId,
    children: jobCatalogs.filter((item) => item.parentId === parentId),
  };
}
