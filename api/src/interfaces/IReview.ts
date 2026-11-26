interface IReview {
  service_id: string;
  author_id: string;
  reviewed_user_id: string;
  title: string;
  comment: string;
  rating: number;
}

export default IReview;
