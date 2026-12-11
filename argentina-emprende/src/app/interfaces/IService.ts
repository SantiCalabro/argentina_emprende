import ICategory from "./ICategory";
import ILocation from "./ILocation";
import IReview from "./IReview";
import IServicePortfolio from "./IServicePortfolio";
import IUser from "./IUser";

interface IService {
  category_id: string;
  community_id: string;
  createdAt: string;
  description: string;
  id: string;
  is_active: boolean;
  is_hidden: boolean;
  price_from: number;
  title: string;
  updatedAt: string;
  user_id: string;
  user: IUser;
  review: IReview[];
  category: ICategory;
  locations: ILocation[];
  service_portfolio: IServicePortfolio[];
}

export default IService;
