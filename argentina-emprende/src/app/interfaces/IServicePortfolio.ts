import IPortfolio from "./IPortfolio";

interface IServicePortfolio {
  id: string;
  service_id: string;
  portfolio_id: string;
  portfolio: IPortfolio;
}

export default IServicePortfolio;
