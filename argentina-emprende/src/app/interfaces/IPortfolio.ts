import IPortfolioImages from "./IPortfolioImages";

interface IPortfolio {
  id: string;
  user_id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  portfolio_images: IPortfolioImages[];
}

export default IPortfolio;
