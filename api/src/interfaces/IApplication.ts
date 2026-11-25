interface IApplication {
  id: string;
  job_id: string;
  applicant_id: string;
  cover_letter: string | null;
  application_status: string;
}

export default IApplication;
