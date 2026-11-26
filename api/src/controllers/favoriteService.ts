import { Request, Response } from "express";
import {
  createFavoriteServiceService,
  deleteFavServiceService,
  getAllFavsServicesByUserService,
} from "../services/favoriteServiceService";

export const getAllFavoriteServicesByUser = async (
  req: Request,
  res: Response,
) => {
  try {
    const { user_id } = req.params;
    if (typeof user_id === "string") {
      const allFavs = await getAllFavsServicesByUserService(user_id);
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

export const createFavoriteService = async (req: Request, res: Response) => {
  try {
    const newFav = await createFavoriteServiceService(req.body);
    res.status(200).json(newFav);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteFavoriteService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteFavServiceService(id);
      res.status(200).send("Favorite Service deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
