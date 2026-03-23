import { useState } from "react";
import type { ChangeEvent, Dispatch, SetStateAction } from "react";
import { uploadMediaAsset } from "../../api/mediaAssetApi";
import type { Job } from "../../types/job";

type Props = {
  setJobs: Dispatch<SetStateAction<Job[]>>;
};

export default function FileUploader({ setJobs }: Props) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("ファイルを選択してください。");
      return;
    }

    try {
      setIsUploading(true);

      const result = await uploadMediaAsset(selectedFile);

      if (!result.job_id) {
        throw new Error("job_id がありません");
      }

      // 仮のJobを追加（あとでポーリングで上書き）
      setJobs((prev) => [
        {
          job_id: result.job_id,
          file_name: selectedFile.name,
          upload_status: "queued",
        },
        ...prev,
      ]);

      setMessage(`アップロード成功: ${result.job_id}`);
    } catch (error) {
      setMessage("アップロードに失敗しました。");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <input type="file" onChange={handleChange} />
      <button onClick={handleUpload} disabled={isUploading}>
        {isUploading ? "アップロード中..." : "アップロード"}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
