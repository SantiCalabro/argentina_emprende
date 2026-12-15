import React from "react";

export default function JobsStats({
  completedJobs,
  rating,
}: {
  completedJobs: number;
  rating: number;
}) {
  return (
    <div className="bg-soft-pink rounded-xl w-full h-fit flex justify-between p-6">
      <div className="flex flex-col gap-1">
        <span className="font-bold text-h2 text-dark">{completedJobs}</span>
        <p className="text-body-sm text-gray-2">Trabajos completos</p>
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-bold text-h2 text-dark">{rating}</span>
        <p className="text-body-sm text-gray-2">Calificación</p>
      </div>
    </div>
  );
}
