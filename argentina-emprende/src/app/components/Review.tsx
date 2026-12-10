import React from "react";
import { formatTimeAgo } from "../utils/formatTimeAgo";
import IReview from "../interfaces/IReview";
import StarIcon from "./icons/StarIcon";

export default function Review({ review }: { review: IReview }) {
  return (
    <div className="flex flex-col gap-2 pb-4 border-b border-gray">
      <div className="flex items-center gap-2">
        <StarIcon style="" count={review.rating} />

        <span className="text-tag text-dark font-bold">
          {review.author.first_name} {review.author.last_name.slice(0, 1)}
        </span>
        <span className="text-gray-2 text-caption">
          · {formatTimeAgo(review.createdAt)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-title font-bold text-dark">{review.title}</h3>
        <p className="text-body-sm text-gray-2">{review.comment}</p>
      </div>
    </div>
  );
}
