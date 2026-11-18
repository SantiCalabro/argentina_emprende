import IUser from "../interfaces/IUser";
import {
  createUserService,
  postUserService,
  updateUserService,
  deleteUserService,
} from "../services/userService";
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  const newUser: IUser = await createUserService(req.body);
  res.status(201).json(newUser);
};
export const postUser = async () => {};
export const updateUser = async () => {};
export const deleteUser = async () => {};
