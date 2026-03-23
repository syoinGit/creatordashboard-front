import type { Job } from "../types/job";

const BASE_URL = "http://127.0.0.1:8000";

export type UploadResponse = {
  job_id: string;
};

export async function uploadMediaAsset(
  file: File
): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/media-assets/register`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("アップロードに失敗しました。");
  }

  return response.json();
}

export async function getUploadJob(job_id: string): Promise<Job | null> {
  const response = await fetch(`${BASE_URL}/media-assets/${job_id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("ジョブの取得に失敗しました。");
  }

  return response.json();
}
