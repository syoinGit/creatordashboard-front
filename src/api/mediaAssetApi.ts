export type UploadResponse = {
  job_id?: string;
  storage_path?: string;
};

export async function uploadMediaAsset(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("http://127.0.0.1:8000/media-assets/register", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("upload failed");
  }

  return response.json();
}