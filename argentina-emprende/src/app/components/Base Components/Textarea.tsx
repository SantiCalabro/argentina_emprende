import React from "react";

export default function Textarea({
  label,
  name,
  placeholder,
  style,
}: {
  label: string;
  name: string;
  placeholder: string;
  style?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-dark font-bold text-body-sm" htmlFor="description">
        {label}
      </label>
      <textarea
        name={name}
        id={name}
        className={`${style} border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2 `}
        placeholder={placeholder}
      ></textarea>
    </div>
  );
}
