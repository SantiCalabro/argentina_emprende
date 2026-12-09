import ISelectProps from "@/app/interfaces/ISelectProps";
import React from "react";

export default function Input({
  props,
  handleFilter,
}: {
  props: ISelectProps;
  handleFilter: (e: React.ChangeEvent<HTMLSelectElement>, type: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-dark font-bold text-body-sm" htmlFor="locations">
        {props.label}
      </label>
      <select
        onChange={(e) => handleFilter(e, "locations")}
        className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
        name="locations"
        id="locations"
      >
        {props.defaultOption !== "" && (
          <option value="all">{props.defaultOption}</option>
        )}
        {props.options &&
          props.options.map((el, i) => (
            <option value={el.name} key={i}>
              {el.name}
            </option>
          ))}
      </select>
    </div>
  );
}
