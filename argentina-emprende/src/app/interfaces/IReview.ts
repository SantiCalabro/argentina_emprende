interface IReview {
  id: string;
  service_id: string;
  author_id: string;
  reviewed_user_id: string;
  title: string;
  comment: string;
  rating: number | null;
  createdAt: string;
  updatedAt: string;
}
export default IReview;
