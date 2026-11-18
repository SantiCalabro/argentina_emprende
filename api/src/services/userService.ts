import IUser from "../interfaces/IUser";

export const createUserService = async (userData: IUser): Promise<IUser> => {
  const newUser: IUser = {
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
    active: userData.active,
    email: userData.email,
  };

  return newUser;
};
export const postUserService = async () => {};
export const updateUserService = async () => {};
export const deleteUserService = async () => {};
