import IReview from "@/app/interfaces/IReview";
import IService from "@/app/interfaces/IService";
import StarIcon from "../icons/StarIcon";

export default function ReviewsResume({
  service,
  services,
}: {
  service?: IService;
  services?: IService[];
}) {
  const ratingSum = service?.review?.reduce((acc: number, item: IReview) => {
    return acc + item.rating;
  }, 0);

  const allServicesReviews =
    services?.reduce((acc, el) => {
      return acc + (el.review?.length || 0);
    }, 0) ?? 0;

  const servicesRatingSum =
    services?.reduce((acc, el) => {
      const serviceSum =
        el.review?.reduce((sum, item) => sum + item.rating, 0) || 0;
      return acc + serviceSum;
    }, 0) ?? 0;

  const totalReviews = service?.review.length;

  const average =
    ratingSum && totalReviews
      ? ratingSum && totalReviews && ratingSum / totalReviews
      : 0;

  const servicesAverage =
    servicesRatingSum && allServicesReviews
      ? servicesRatingSum &&
        allServicesReviews &&
        servicesRatingSum / allServicesReviews
      : 0;
  return (
    <>
      {service?.review && (
        <div className="flex items-center gap-1">
          <StarIcon style="" count={average} />
          <span className="text">
            {average} ·{" "}
            {totalReviews === 1 ? "1 reseña" : `${totalReviews} reseñas`}
          </span>
        </div>
      )}
      {services && (
        <div className="flex items-center gap-1">
          <StarIcon style="" count={servicesAverage} />
          <span className="text">
            {servicesAverage} ·{" "}
            {allServicesReviews === 1
              ? "1 reseña"
              : `${allServicesReviews} reseñas`}
          </span>
        </div>
      )}
    </>
  );
}
