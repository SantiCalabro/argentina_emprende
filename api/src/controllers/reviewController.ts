import { Request, Response } from "express";
import {
  createReviewService,
  deleteReviewService,
  getAllReviewsByServiceService,
  updateReviewService,
} from "../services/reviewService";

export const getAllReviewsByService = async (req: Request, res: Response) => {
  try {
    const { service_id } = req.params;
    if (typeof service_id === "string") {
      const reviews = await getAllReviewsByServiceService(service_id);
      if (reviews.length) {
        res.status(200).json(reviews);
      } else {
        res.status(300).send("This service hasn't got any reviews yet");
      }
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createReview = async (req: Request, res: Response) => {
  try {
    const review = await createReviewService(req.body);
    res.status(200).json(review);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteReview = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteReviewService(id);
      res.status(200).send("Review deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateReview = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const updatedReview = await updateReviewService(id, req.body);
      res.status(200).json(updatedReview);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
