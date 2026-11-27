import IPortfolioImage from "../interfaces/IPortfolioImage";
import { portfolioImageModule } from "../helpers/modules";

export const getAllPortfolioImagesService = async (
  portfolio_item_id: string,
) => {
  const images = await portfolioImageModule.find({
    where: {
      portfolio_item_id: portfolio_item_id,
    },
  });
  if (images.length) {
    return images;
  } else {
    return "no images for this portfolio";
  }
};

export const createPortfolioImageService = async (
  imageData: IPortfolioImage,
) => {
  const image = {
    portfolio_item_id: imageData.portfolio_item_id,
    url: imageData.url,
    position: imageData.position,
  };
  const newImage = await portfolioImageModule.create(image);
  const results = await portfolioImageModule.save(newImage);
  return results;
};

export const deletePortfolioImageService = async (id: string) => {
  const deletedImage = await portfolioImageModule.delete({ id });
  return deletedImage;
};
