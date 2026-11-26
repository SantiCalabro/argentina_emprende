import IPortfolio from "../interfaces/IPortfolio";
import { portfolioModule } from "../helpers/modules";

export const createPortfolioService = async (portfolioData: IPortfolio) => {
  const portfolio = {
    user_id: portfolioData.user_id,
    title: portfolioData.title,
    description: portfolioData.description,
  };
  const newPortfolio = await portfolioModule.create(portfolio);
  const results = await portfolioModule.save(newPortfolio);
  return results;
};

export const getPortfoliosByUserService = async (user_id: string) => {
  const portfolios = await portfolioModule.find({
    where: {
      user_id: user_id,
    },
  });
  return portfolios;
};

export const updatePortfolioService = async (
  id: string,
  portfolioData: IPortfolio,
) => {
  const portfolio = await portfolioModule.findOneBy({ id });
  if (portfolio) {
    const updatePortfolio = await portfolioModule.merge(
      portfolio,
      portfolioData,
    );
    const results = await portfolioModule.save(updatePortfolio);
    return results;
  }
};

export const deletePortfolioService = async (id: string) => {
  const deleted = await portfolioModule.delete(id);
  return deleted;
};
