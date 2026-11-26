import IReview from "../interfaces/IReview";
import { reviewModule } from "../helpers/modules";

export const getAllReviewsByServiceService = async (service_id: string) => {
  const reviews = await reviewModule.find({
    where: { service_id: service_id },
  });
  return reviews;
};

export const createReviewService = async (reviewData: IReview) => {
  const review = {
    service_id: reviewData.service_id,
    author_id: reviewData.author_id,
    reviewed_user_id: reviewData.reviewed_user_id,
    title: reviewData.title,
    comment: reviewData.comment,
    rating: reviewData.rating,
  };
  const newReview = await reviewModule.create(review);
  const results = await reviewModule.save(newReview);
  return results;
};

export const updateReviewService = async (id: string, reviewData: IReview) => {
  const review = await reviewModule.findOneBy({ id });
  if (review) {
    const update = await reviewModule.merge(review, reviewData);
    const results = await reviewModule.save(update);
    return results;
  }
};

export const deleteReviewService = async (id: string) => {
  const review = await reviewModule.delete(id);
  return review;
};
