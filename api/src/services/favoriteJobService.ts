import IFavoriteJob from "../interfaces/IFavoriteJob";
import { favJoboModule } from "../helpers/modules";

export const createFavoriteJobService = async (jobData: IFavoriteJob) => {
  const job = {
    user_id: jobData.user_id,
    job_id: jobData.job_id,
  };

  const favJobExists = await favJoboModule.exists({
    where: {
      user_id: jobData.user_id,
      job_id: jobData.job_id,
    },
  });
  if (!favJobExists) {
    const newFav = await favJoboModule.create(job);
    const results = await favJoboModule.save(newFav);
    return results;
  } else {
    throw new Error("This job is already on favorites");
  }
};

export const getAllFavsJobsByUserService = async (user_id: string) => {
  const allFavs = await favJoboModule.find({
    where: {
      user_id: user_id,
    },
  });
  return allFavs;
};

export const deleteFavJobService = async (id: string) => {
  const deleted = await favJoboModule.delete(id);
  return deleted;
};
