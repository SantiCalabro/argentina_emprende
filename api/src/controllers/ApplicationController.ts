import { Request, Response } from "express";
import {
  createApplicationService,
  deleteApplicationService,
  getAllApplicationsByApplicantService,
  getAllApplicationsService,
  updateApplicationsService,
} from "../services/ApplicationService";
export const createApplication = async (req: Request, res: Response) => {
  try {
    const newApplication = await createApplicationService(req.body);
    res.status(200).json(newApplication);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllApplications = async (req: Request, res: Response) => {
  const { job_id } = req.params;
  try {
    if (typeof job_id === "string") {
      const allApplications = await getAllApplicationsService(job_id);
      res.status(200).json(allApplications);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllApplicationsByApplicant = async (
  req: Request,
  res: Response,
) => {
  const { applicant_id } = req.params;
  try {
    if (typeof applicant_id === "string") {
      const allApplications =
        await getAllApplicationsByApplicantService(applicant_id);
      res.status(200).json(allApplications);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateApplication = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const updatedApp = await updateApplicationsService(id, req.body);
      res.status(200).json(updatedApp);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteApplication = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      await deleteApplicationService(id);
      res.status(200).json({ msg: "Application deleted successfully" });
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
