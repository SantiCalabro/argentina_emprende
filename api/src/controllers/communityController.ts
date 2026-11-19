import { AppDataSource } from "../config/data-source";
import { Community } from "../entities/Community";
import { createCommunityService } from "../services/communityService";
import { Request, Response } from "express";

export const createCommunity = async (req: Request, res: Response) => {
  try {
    const results = await createCommunityService(req.body);
    res.status(200).json(results);
  } catch (error) {
    res.status(400).json({ msg: "Algo salió mal" });
  }
};

export const getCommunities = async (req: Request, res: Response) => {
  const communities = await AppDataSource.getRepository(Community).find();
  res.json(communities);
};
