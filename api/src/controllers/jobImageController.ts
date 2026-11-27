import { Request, Response } from "express";
import {
  createJobImageService,
  deleteJobImageService,
  getAllJobImagesService,
} from "../services/jobImageService";

export const getAllJobImages = async (req: Request, res: Response) => {
  try {
    const { job_id } = req.params;
    if (typeof job_id === "string") {
      const allImages = await getAllJobImagesService(job_id);
      res.status(200).json(allImages);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createJobImage = async (req: Request, res: Response) => {
  try {
    const image = await createJobImageService(req.body);
    res.status(200).json(image);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteJobImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteJobImageService(id);
      res.status(200).json("image deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
