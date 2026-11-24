import {
  createCommunityService,
  deleteCommunityService,
  getCommunityByIdService,
  updateCommunityService,
} from "../services/communityService";
import { Request, Response } from "express";
import { getCommunitiesService } from "../services/communityService";
import ICommunity from "../interfaces/ICommunity";

export const createCommunity = async (req: Request, res: Response) => {
  try {
    const results = await createCommunityService(req.body);
    res.status(200).json(results);
  } catch (error) {
    res.status(400).json({ msg: "Algo salió mal" });
  }
};

export const deleteCommunity = async (req: Request, res: Response) => {
  const { id } = req.body;
  try {
    if (typeof id === "string") {
      await deleteCommunityService(id);
    }
    res.status(200).json({ msg: "Comunidad eliminada con éxito" });
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getCommunities = async (req: Request, res: Response) => {
  const communities: ICommunity[] = await getCommunitiesService();
  res.status(200).json(communities);
};

export const getCommunityById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const foundCommunity = await getCommunityByIdService(id);
      res.status(200).json(foundCommunity);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateCommunities = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    if (typeof id === "string") {
      const results = await updateCommunityService(req.body, id);
      res.status(200).json(results);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
