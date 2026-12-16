import { Request, Response } from "express";
import {
  createJobService,
  deleteJobService,
  getAllJobsByCommunityService,
  getAllJobsByLocationService,
  getAllJobsByUserService,
  getAllJobsService,
  getJobByIdService,
  updateJobService,
} from "../services/jobsService";

export const createJob = async (req: Request, res: Response) => {
  try {
    const createJob = await createJobService(req.body);
    res.status(200).json(createJob);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllJobs = async (req: Request, res: Response) => {
  try {
    const jobs = await getAllJobsService();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getJobById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const job = await getJobByIdService(id);
      res.status(200).json(job);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
export const getAllJobsByUser = async (req: Request, res: Response) => {
  const { user_id } = req.params;
  try {
    if (typeof user_id === "string") {
      const allJobs = await getAllJobsByUserService(user_id);
      res.status(200).json(allJobs);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllJobsByLocation = async (req: Request, res: Response) => {
  const { location_id } = req.params;
  try {
    if (typeof location_id === "string") {
      const allJobs = await getAllJobsByLocationService(location_id);
      res.status(200).json(allJobs);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllJobsByCommunity = async (req: Request, res: Response) => {
  const { community_id } = req.params;
  try {
    if (typeof community_id === "string") {
      const allJobs = await getAllJobsByCommunityService(community_id);
      res.status(200).json(allJobs);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateJob = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const update = await updateJobService(id, req.body);
      res.status(200).json(update);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      await deleteJobService(id);
      res.status(200).json({ msg: "Job deleted successfully" });
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
