import React from "react";
import Input from "./Base Components/Input";
import ISelectProps from "../interfaces/ISelectProps";

export default function ServiceFilters({
  options,
  handleFilter,
}: {
  options: string[];
  handleFilter: (
    e:
      | React.ChangeEvent<HTMLSelectElement>
      | React.MouseEvent<HTMLButtonElement>,
    type: string,
  ) => void;
}) {
  const props: ISelectProps = {
    options: options,
    label: "Localidades",
    defaultOption: "Todas",
  };
  const pricingProps: ISelectProps = {
    options: ["Más bajo", "Más alto"],
    label: "Ordenar por precio",
    defaultOption: "Aleatorio",
  };

  return (
    <div className="filters flex flex-col mt-6 gap-6 ">
      <Input props={props} handleFilter={handleFilter} type={"location"} />
      <Input
        props={pricingProps}
        handleFilter={handleFilter}
        type={"pricing"}
      />

      <button
        value="clear"
        onClick={(e) => handleFilter(e, "locations")}
        className="cursor-pointer font-bold text-caption text-primary text-left"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
