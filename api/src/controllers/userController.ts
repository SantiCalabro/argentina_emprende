import { userModule } from "../helpers/modules";
import IUser from "../interfaces/IUser";
import {
  createUserService,
  gettUserService,
  updateUserService,
  deleteUserService,
  getUserByIdService,
} from "../services/userService";
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  try {
    const newUser: IUser = await createUserService(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json(error);
  }
};
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const allUsers = await gettUserService();
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const userFound = await getUserByIdService(id);
      res.status(200).json(userFound);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const results = await updateUserService(req.body, id);
      res.status(200).json(results);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteUserService(id);
      res.status(200).json({ msg: "User deleted successfully" });
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
