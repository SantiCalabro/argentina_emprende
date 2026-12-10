import IReview from "@/app/interfaces/IReview";
import IService from "@/app/interfaces/IService";
import StarIcon from "../icons/StarIcon";

export default function ReviewsResume({ service }: { service: IService }) {
  const ratingSum = service?.review?.reduce((acc: number, item: IReview) => {
    return acc + item.rating;
  }, 0);
  const totalReviews = service?.review.length;

  const average = ratingSum && totalReviews && ratingSum / totalReviews;
  return (
    <>
      {service.review && (
        <div className="flex items-center gap-1">
          <StarIcon style="" count={average} />
          <span className="text">
            {average} ·{" "}
            {totalReviews === 1 ? "1 reseña" : `${totalReviews} reseñas`}
          </span>
        </div>
      )}
    </>
  );
}
