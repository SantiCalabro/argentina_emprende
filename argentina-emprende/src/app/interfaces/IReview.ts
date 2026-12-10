import IAuthor from "./IAuthor";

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
  author: IAuthor;
}
export default IReview;
