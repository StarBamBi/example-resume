export interface JobCatalog {
  id: string;
  name: string;
  parentId: string | null;
  isLeaf: boolean;
}

export interface RootCatalogResponse {
  root: JobCatalog[];
}

export interface JobCatalogResponse {
  jobCatalog: JobCatalog;
}

export interface ChildrenCatalogResponse {
  parentId: string;
  children: JobCatalog[];
}
