import IServicePortfolio from "../interfaces/IServicePortfolio";
import { servicePortfolioModule } from "../helpers/modules";

export const createServicePortfolioService = async (
  itemData: IServicePortfolio,
) => {
  const item = {
    service_id: itemData.service_id,
    portfolio_id: itemData.portfolio_id,
  };

  const itemExists = await servicePortfolioModule.exists({
    where: {
      service_id: itemData.service_id,
      portfolio_id: itemData.portfolio_id,
    },
  });
  if (!itemExists) {
    const newItem = await servicePortfolioModule.create(item);
    const results = await servicePortfolioModule.save(newItem);
    return results;
  } else {
    throw new Error("This portfolio already exists for this service");
  }
};

export const deleteServicePortfolioService = async (id: string) => {
  const deletedItem = await servicePortfolioModule.delete({ id });
  return deletedItem;
};
