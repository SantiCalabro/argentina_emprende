import { Request, Response } from "express";
import {
  createPortfolioImageService,
  deletePortfolioImageService,
  getAllPortfolioImagesService,
} from "../services/portfolioImageService";

export const getAllPortfolioImages = async (req: Request, res: Response) => {
  try {
    const { portfolio_item_id } = req.params;
    if (typeof portfolio_item_id === "string") {
      const allImages = await getAllPortfolioImagesService(portfolio_item_id);
      res.status(200).json(allImages);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createPortfolioImage = async (req: Request, res: Response) => {
  try {
    const newImage = await createPortfolioImageService(req.body);
    res.status(200).json(newImage);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deletePortfolioImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deletePortfolioImageService(id);
      res.status(200).send("image deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
