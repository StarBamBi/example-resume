interface SubmitResumeRequest {
  jobCatalogId: string;
  shortIntroduction: string;
  relatedExperiences: {
    title: string;
    period: string;
  }[];
}

interface SubmitResumeResponse {
  id: string;
}

export async function submitResume(
  payload: SubmitResumeRequest
): Promise<SubmitResumeResponse> {
  // ✅ 과제용 mock API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: crypto.randomUUID(),
      });
    }, 1000);
  });
}
