import { useEffect, useRef, useState } from "react";
import { getUploadJob } from "../api/mediaAssetApi";
import FileUploader from "../components/layout/FileUploader";
import JobTray from "../components/layout/JobTray";
import type { Job } from "../types/job";

export default function MediaAssetPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const jobsRef = useRef<Job[]>([]);

  useEffect(() => {
    jobsRef.current = jobs;
  }, [jobs]);

  useEffect(() => {
    const intervalId = setInterval(async () => {
      const currentJobs = jobsRef.current;
      if (currentJobs.length === 0) return;

      try {
        const updated = await Promise.all(
          currentJobs.map(async (job) => {
            if (
              job.upload_status === "completed" ||
              job.upload_status === "failed"
            ) {
              return job;
            }
            const latestJob = await getUploadJob(job.job_id);
            return latestJob ?? job;
          })
        );

        setJobs(updated);
      } catch (error) {
        console.error("ジョブの取得に失敗しました", error);
      }
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <FileUploader setJobs={setJobs} />
      <JobTray jobs={jobs} />
    </>
  );
}
