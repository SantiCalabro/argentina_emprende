import IJobImage from "../interfaces/IJobImage";
import { jobImageModule } from "../helpers/modules";

export const getAllJobImagesService = async (job_id: string) => {
  const allImages = await jobImageModule.find({
    where: {
      job_id: job_id,
    },
  });
  if (allImages.length) {
    return allImages;
  } else {
    return "no images for this job yet";
  }
};

export const createJobImageService = async (jobImageData: IJobImage) => {
  const job = {
    job_id: jobImageData.job_id,
    position: jobImageData.position,
    url: jobImageData.url,
  };
  const newImage = await jobImageModule.create(job);
  const results = await jobImageModule.save(newImage);
  return results;
};

export const deleteJobImageService = async (id: string) => {
  const deletedImage = await jobImageModule.delete(id);
  return deletedImage;
};
