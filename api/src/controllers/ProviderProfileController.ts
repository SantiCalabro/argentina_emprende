import { Request, Response } from "express";
import {
  createProviderProfileService,
  deleteProviderProfileService,
  updateProviderProfileService,
} from "../services/ProviderProfileService";

export const createProviderProfile = async (req: Request, res: Response) => {
  try {
    const newProfile = await createProviderProfileService(req.body);
    res.status(200).json(newProfile);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteProviderProfile = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      await deleteProviderProfileService(id);
      res
        .status(200)
        .json({ msg: "Provider profile was successfully deleted" });
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateProviderProfile = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const updatedProfile = await updateProviderProfileService(id, req.body);
      res.status(200).json(updatedProfile);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
