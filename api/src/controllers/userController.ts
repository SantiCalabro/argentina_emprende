import IUser from "../interfaces/IUser";
import {
  createUserService,
  postUserService,
  updateUserService,
  deleteUserService,
} from "../services/userService";
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  console.log("req.body");
  const { name, age, email, active } = req.body;

  const newUser: IUser = await createUserService({ name, age, email, active });
  res.status(201).json(newUser);
};
export const postUser = async () => {};
export const updateUser = async () => {};
export const deleteUser = async () => {};
