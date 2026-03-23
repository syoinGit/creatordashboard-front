export type Job = {
    job_id: string;
    file_name: string;
    upload_status: "queued" | "pending" | "processing" | "completed" | "failed";
}
