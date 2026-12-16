import React from "react";

export default function MainTitleSection({
  overline,
  title,
  description,
}: {
  overline?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      {overline && (
        <span className="uppercase text-overline text-primary font-bold">
          {overline}
        </span>
      )}
      <h1 className="font-bold text-display text-dark">{title}</h1>
      {description && <p className="text-gray-2 text-body">{description}</p>}
    </div>
  );
}
