import IUser from "../interfaces/IUser";
import { userModule } from "../helpers/modules";
import { User } from "../entities/User";

export const createUserService = async (userData: IUser): Promise<User> => {
  const user: IUser = {
    community_id: userData.community_id,
    location_id: userData.location_id,
    first_name: userData.first_name,
    last_name: userData.last_name,
    whatsapp: userData.whatsapp,
    birth_date: userData.birth_date,
    avatar_url: userData.avatar_url,
    cv_url: userData.cv_url,
    role: userData.role,
    is_suspended: userData.is_suspended,
    email: userData.email,
  };

  const newUser = userModule.create(user);
  const results = await userModule.save(newUser);
  return results;
};
export const gettUserService = async () => {
  const users = await userModule.find();
  return users;
};

export const getUserByIdService = async (id: string) => {
  const user = await userModule.findOne({
    where: { id },
    relations: {
      jobs: true,
      services: {
        review: {
          author: true,
        },
        category: true,
        user: true,
        locations: true,
      },
      favorite_jobs: true,
      favorite_services: true,
      reviews_received: true,
      provider_profile: true,
      location: true,
    },
  });
  return user;
};
export const updateUserService = async (userData: IUser, id: string) => {
  const user = await userModule.findOneBy({ id });
  if (user) {
    const updateUser = await userModule.merge(user, userData);
    const results = await userModule.save(updateUser);
    return results;
  } else return;
};
export const deleteUserService = async (id: string) => {
  const deleteUser = userModule.delete(id);
  return deleteUser;
};
