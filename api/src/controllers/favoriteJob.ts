import { Request, Response } from "express";

import {
  createFavoriteJobService,
  deleteFavJobService,
  getAllFavsJobsByUserService,
} from "../services/favoriteJobService";

export const getAllFavoriteJobsByUser = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.params;
    if (typeof user_id === "string") {
      const allFavs = await getAllFavsJobsByUserService(user_id);
      if (allFavs.length) {
        res.status(200).json(allFavs);
      } else {
        res.status(300).send("This user hasn't got any favorite services");
      }
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createFavoriteJob = async (req: Request, res: Response) => {
  try {
    const newFav = await createFavoriteJobService(req.body);
    res.status(200).json(newFav);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteFavoriteJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteFavJobService(id);
      res.status(200).send("Favorite job deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
