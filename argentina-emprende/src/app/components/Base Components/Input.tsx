import ISelectProps from "@/app/interfaces/ISelectProps";
import React from "react";

export default function Input({
  props,
  handleFilter,
  type,
}: {
  props: ISelectProps;
  handleFilter: (e: React.ChangeEvent<HTMLSelectElement>, type: string) => void;
  type: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-dark font-bold text-body-sm" htmlFor="locations">
        {props.label}
      </label>
      <select
        onChange={(e) => handleFilter(e, type)}
        className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
        name={type}
        id={type}
      >
        {props.defaultOption !== "" && (
          <option value="all">{props.defaultOption}</option>
        )}
        {props.options &&
          props.options.map((el, i) => (
            <option value={el} key={i}>
              {el}
            </option>
          ))}
      </select>
    </div>
  );
}
