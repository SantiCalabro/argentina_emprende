import UserDto from "../dto/userDto";
import IUser from "../interfaces/IUser";

const users: IUser[] = [];
let id: number = 0;
export const createUserService = async (userData: UserDto): Promise<IUser> => {
  const newUser: IUser = {
    id,
    age: userData.age,
    name: userData.name,
    email: userData.email,
    active: userData.active,
  };

  users.push(newUser);
  id++;
  return newUser;
};
export const postUserService = async () => {};
export const updateUserService = async () => {};
export const deleteUserService = async () => {};
