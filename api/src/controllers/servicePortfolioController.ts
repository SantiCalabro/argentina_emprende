import { Request, Response } from "express";
import {
  createServicePortfolioService,
  deleteServicePortfolioService,
} from "../services/servicePortfolioService";

export const createServicePortfolio = async (req: Request, res: Response) => {
  try {
    const newItem = await createServicePortfolioService(req.body);
    res.status(200).json(newItem);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteServicePortfolio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteServicePortfolioService(id);
      res.status(200).send("Item deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
