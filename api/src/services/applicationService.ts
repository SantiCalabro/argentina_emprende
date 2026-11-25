import IApplication from "../interfaces/IApplication";
import { applicationModule } from "../helpers/modules";

export const createApplicationService = async (appData: IApplication) => {
  const application = {
    job_id: appData.job_id,
    applicant_id: appData.applicant_id,
    cover_letter: appData.cover_letter,
    application_status: appData.application_status,
  };
  const createApp = await applicationModule.create(application);
  const results = await applicationModule.save(createApp);
  return results;
};

export const getAllApplicationsService = async (job_id: string) => {
  const allApps = await applicationModule.find({
    where: {
      job_id: job_id,
    },
  });
  return allApps;
};

export const getAllApplicationsByApplicantService = async (
  applicant_id: string,
) => {
  const applications = await applicationModule.find({
    where: {
      applicant_id: applicant_id,
    },
  });
  return applications;
};

export const updateApplicationsService = async (
  id: string,
  appData: IApplication,
) => {
  const application = await applicationModule.findOneBy({ id });
  if (application) {
    const updateApp = await applicationModule.merge(application, appData);
    const results = await applicationModule.save(updateApp);
    return results;
  }
};

export const deleteApplicationService = async (id: string) => {
  const deletedApp = await applicationModule.delete(id);
  return deletedApp;
};
