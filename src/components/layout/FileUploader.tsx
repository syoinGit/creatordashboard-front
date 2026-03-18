import { useState } from "react";
import type { ChangeEvent } from "react";
import { uploadMediaAsset } from "../../api/mediaAssetApi";

export default function FileUploader() {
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
      setMessage(`アップロード成功: ${result.job_id ?? "job idなし"}`);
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