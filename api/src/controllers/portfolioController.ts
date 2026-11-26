import { Request, Response } from "express";
import {
  createPortfolioService,
  deletePortfolioService,
  getPortfoliosByUserService,
  updatePortfolioService,
} from "../services/portfolioService";

export const getPortfolioByUser = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.params;
    if (typeof user_id === "string") {
      const portfolios = await getPortfoliosByUserService(user_id);
      if (portfolios.length) {
        res.status(200).json(portfolios);
      } else {
        res.status(300).send("No portfolios found for this user");
      }
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updatePortfolio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const portfolio = await updatePortfolioService(id, req.body);
      res.status(200).json(portfolio);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createPortfolio = async (req: Request, res: Response) => {
  try {
    const portfolio = await createPortfolioService(req.body);
    res.status(200).json(portfolio);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deletePortfolio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deletePortfolioService(id);
      res.status(200).send("Portfolio deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
