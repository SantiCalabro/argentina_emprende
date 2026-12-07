import ILocation from "@/app/interfaces/Ilocation";
import React from "react";

export default function Input({
  label,
  options,
  defaultOption,
}: {
  label: string;
  options: ILocation[];
  defaultOption: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-dark font-bold text-body-sm" htmlFor="locations">
        {label}
      </label>
      <select
        className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
        name="locations"
        id="locations"
      >
        {defaultOption !== "" && <option value="">{defaultOption}</option>}
        {options &&
          options.map((el, i) => (
            <option value="" key={i}>
              {el.name}
            </option>
          ))}
      </select>
    </div>
  );
}
