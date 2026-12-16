import ISelectProps from "@/app/interfaces/ISelectProps";
import React from "react";

export default function Input({
  label,
  options,
  defaultOption,
  handleFilter,
  type,
  width,
  description,
}: {
  label: string;
  options: string[];
  defaultOption: string;
  handleFilter: (e: React.ChangeEvent<HTMLSelectElement>, type: string) => void;
  type: string;
  width?: string;
  description?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${width}`}>
      <label className="text-dark font-bold text-body-sm" htmlFor="locations">
        {label}
      </label>
      <select
        onChange={(e) => handleFilter(e, type)}
        className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
        name={type}
        id={type}
      >
        {defaultOption !== "" && <option value="all">{defaultOption}</option>}
        {options &&
          options.map((el, i) => (
            <option value={el} key={i}>
              {el}
            </option>
          ))}
      </select>
      {description && <p className="text-[12px] text-gray-2">{description}</p>}
    </div>
  );
}
