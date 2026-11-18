import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import IUser from "../interfaces/IUser";

const user1: IUser = {
  community_id: "550e8400-e29b-41d4-a716-446655440000",
  location_id: "550e8400-e29b-41d4-a716-446655440000",
  first_name: "Santiago",
  last_name: "Calabró",
  whatsapp: "123456",
  birth_date: "12-18-1993",
  avatar_url: "string",
  cv_url: "string",
  role: "superadmin",
  is_suspended: false,
  active: true,
  email: "string",
};

export const preloadData = async () => {
  await AppDataSource.manager.transaction(
    async (transactionalEntityManager) => {
      const newUser1 = await AppDataSource.getRepository(User).create(user1);
      await transactionalEntityManager.save(newUser1);
    },
  );
};
