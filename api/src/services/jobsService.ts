import { Job } from "../entities/Job";
import { jobModule } from "../helpers/modules";
import IJob from "../interfaces/IJob";

export const createJobService = async (jobData: IJob): Promise<Job> => {
  const job: IJob = {
    user_id: jobData.user_id,
    community_id: jobData.community_id,
    category_id: jobData.category_id,
    location_id: jobData.location_id,
    title: jobData.title,
    description: jobData.description,
    status: jobData.status,
    deadline: jobData.deadline,
    is_hidden: jobData.is_hidden,
  };
  const newJob = await jobModule.create(job);
  const results = await jobModule.save(newJob);
  return results;
};

export const getAllJobsService = async () => {
  const allJobs = await jobModule.find();
  return allJobs;
};
export const getJobByIdService = async (id: string) => {
  const job = await jobModule.findOne({
    where: { id },
    relations: {
      user: true,
      category: true,
      location: true,
    },
  });
  return job;
};

export const getAllJobsByUserService = async (user_id: string) => {
  const jobs = await jobModule.find({
    where: {
      user_id: user_id,
    },
  });
  if (jobs.length) {
    return jobs;
  } else {
    return "No jobs found for this user";
  }
};

export const getAllJobsByLocationService = async (location_id: string) => {
  const jobs = await jobModule.find({
    where: {
      location_id: location_id,
    },
    relations: {
      location: true,
      category: true,
      user: true,
    },
  });
  if (jobs.length) {
    return jobs;
  } else {
    return "No jobs found for this location";
  }
};

export const getAllJobsByCommunityService = async (community_id: string) => {
  const jobs = await jobModule.find({
    where: {
      community_id: community_id,
    },
    relations: {
      location: true,
      category: true,
      user: true,
    },
  });
  if (jobs.length) {
    return jobs;
  } else {
    return "No jobs found for this community";
  }
};

export const updateJobService = async (id: string, jobData: IJob) => {
  const job = await jobModule.findOneBy({ id });
  if (job) {
    const updatedJob = await jobModule.merge(job, jobData);
    const results = await jobModule.save(updatedJob);
    return results;
  }
};

export const deleteJobService = async (id: string) => {
  const deletedJob = await jobModule.delete(id);
  return deletedJob;
};
