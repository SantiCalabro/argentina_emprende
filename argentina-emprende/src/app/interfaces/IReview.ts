import IUser from "./IUser";

interface IReview {
  id: string;
  service_id: string;
  author_id: string;
  reviewed_user_id: string;
  title: string;
  comment: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  author: IUser;
}
export default IReview;
