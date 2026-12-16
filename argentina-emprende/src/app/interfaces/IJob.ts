import ICategory from "./ICategory";
import ILocation from "./ILocation";
import IUser from "./IUser";

interface IJob {
  id: string;
  user_id: string;
  community_id: string;
  category_id: string;
  location_id: string;
  title: string;
  description: string;
  status: string;
  deadline: string | null;
  is_hidden: boolean;
  createdAt: string;
  updatedAt: string;
  location: ILocation;
  category: ICategory;
  user: IUser;
}

export default IJob;
