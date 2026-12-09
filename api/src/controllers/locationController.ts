import { updateCommunityService } from "../services/communityService";
import {
  createLocationService,
  deleteLocationService,
  getLocationByIdService,
  getLocationsByCommunityService,
  getLocationsService,
  updateLocationService,
} from "../services/locationService";
import { Request, Response } from "express";

export const createLocation = async (req: Request, res: Response) => {
  try {
    const newLocation = await createLocationService(req.body);
    res.status(200).json(newLocation);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getLocations = async (req: Request, res: Response) => {
  try {
    const allLocations = await getLocationsService();
    res.status(200).json(allLocations);
  } catch (error) {
    res.status(400).json(error);
  }
};
export const getLocationsByCommunity = async (req: Request, res: Response) => {
  try {
    const { community_id } = req.params;
    if (typeof community_id === "string") {
      const allLocations = await getLocationsByCommunityService(community_id);
      res.status(200).json(allLocations);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getLocationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const foundLocation = await getLocationByIdService(id);
      res.status(200).json(foundLocation);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteLocation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteLocationService(id);
      res.status(200).json({ msg: "Location deleted successfully" });
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateLocation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const updateCommunity = await updateLocationService(req.body, id);
      res.status(200).send(updateCommunity);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
