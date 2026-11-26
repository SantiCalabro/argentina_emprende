import IFavoriteService from "../interfaces/IFavoriteService";
import { favServiceModule } from "../helpers/modules";

export const createFavoriteServiceService = async (
  serviceData: IFavoriteService,
) => {
  const service = {
    user_id: serviceData.user_id,
    service_id: serviceData.service_id,
  };
  const favServiceExists = await favServiceModule.exists({
    where: {
      service_id: serviceData.service_id,
      user_id: serviceData.user_id,
    },
  });
  if (!favServiceExists) {
    const newFav = await favServiceModule.create(service);
    const results = await favServiceModule.save(newFav);
    return results;
  } else {
    throw new Error("This service is already in favorites");
  }
};

export const getAllFavsServicesByUserService = async (user_id: string) => {
  const allFavs = await favServiceModule.find({
    where: {
      user_id: user_id,
    },
  });
  return allFavs;
};

export const deleteFavServiceService = async (id: string) => {
  const deleted = await favServiceModule.delete(id);
  return deleted;
};
