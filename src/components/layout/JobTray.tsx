import { useState } from "react";
import type { Job } from "../../types/job";

export default function JobTray({ jobs }: { jobs: Job[] }) {
  const [isMinimized, setIsMinimized] = useState(false);

  if (jobs.length === 0) return null;

  const getLabel = (status: string) => {
    switch (status) {
      case "queued":
        return "待機";
      case "processing":
        return "処理中";
      case "completed":
        return "完了";
      case "failed":
        return "失敗";
      default:
        return status;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "queued":
        return {
          color: "#92400e",
          backgroundColor: "#fef3c7",
        };
      case "processing":
        return {
          color: "#1d4ed8",
          backgroundColor: "#dbeafe",
        };
      case "completed":
        return {
          color: "#166534",
          backgroundColor: "#dcfce7",
        };
      case "failed":
        return {
          color: "#b91c1c",
          backgroundColor: "#fee2e2",
        };
      default:
        return {
          color: "#374151",
          backgroundColor: "#f3f4f6",
        };
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        right: 12,
        bottom: 12,
        width: 280,
        backgroundColor: "#ffffff",
        border: "1px solid #d1d5db",
        borderRadius: 10,
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.14)",
        overflow: "hidden",
        fontSize: 12,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 10px",
          backgroundColor: "#1f2937",
          color: "#ffffff",
        }}
      >
        <div style={{ fontWeight: 600 }}>アップロード状況</div>

        <button
          type="button"
          onClick={() => setIsMinimized((prev) => !prev)}
          style={{
            border: "none",
            background: "transparent",
            color: "#ffffff",
            cursor: "pointer",
            fontSize: 14,
            padding: 0,
            lineHeight: 1,
          }}
          title={isMinimized ? "展開" : "最小化"}
        >
          {isMinimized ? "▢" : "－"}
        </button>
      </div>

      {!isMinimized && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 72px",
              padding: "6px 10px",
              fontWeight: 600,
              color: "#4b5563",
              backgroundColor: "#f9fafb",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            <div>ファイル</div>
            <div style={{ textAlign: "right" }}>進捗</div>
          </div>

          <div
            style={{
              maxHeight: 160,
              overflowY: "auto",
              backgroundColor: "#ffffff",
            }}
          >
            {jobs.map((job) => {
              const statusStyle = getStatusStyle(job.upload_status);

              return (
                <div
                  key={job.job_id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 72px",
                    gap: 8,
                    alignItems: "center",
                    padding: "8px 10px",
                    borderBottom: "1px solid #f3f4f6",
                    opacity: job.upload_status === "completed" ? 0.88 : 1,
                  }}
                >
                  <div
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      color: "#111827",
                    }}
                    title={job.file_name}
                  >
                    {job.file_name}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <span
                      style={{
                        ...statusStyle,
                        display: "inline-block",
                        minWidth: 58,
                        textAlign: "center",
                        borderRadius: 9999,
                        padding: "3px 8px",
                        fontWeight: 600,
                        fontSize: 11,
                      }}
                    >
                      {getLabel(job.upload_status)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}