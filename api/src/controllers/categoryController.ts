import { Request, Response } from "express";
import {
  createCategoryService,
  deleteCategoryService,
  getAllCategoriesService,
  updateCategoryService,
} from "../services/categoryService";

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const categories = await getAllCategoriesService();
    res.status(200).json(categories);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const newCategory = await createCategoryService(req.body);
    res.status(200).json(newCategory);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const category = await updateCategoryService(id, req.body);
      res.status(200).json(category);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteCategoryService(id);
      res.status(200).send("category deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
