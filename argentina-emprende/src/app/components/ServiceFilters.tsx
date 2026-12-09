import React from "react";
import SwitchToggle from "./Base Components/SwitchToggle";
import Input from "./Base Components/Input";
import ILocation from "../interfaces/ILocation";
import ISelectProps from "../interfaces/ISelectProps";

export default function ServiceFilters({
  locations,
  handleFilter,
}: {
  locations: ILocation[];
  handleFilter: (e: React.ChangeEvent<HTMLSelectElement>, type: string) => void;
}) {
  const props: ISelectProps = {
    options: locations,
    label: "Localidades",
    defaultOption: "Todas",
  };
  return (
    <div className="filters flex flex-col mt-6 gap-6 ">
      <Input props={props} handleFilter={handleFilter} />

      <SwitchToggle style="justify-between" label="Solo disponibles" />
      <button className="font-bold text-caption text-primary text-left">
        Limpiar filtros
      </button>
    </div>
  );
}
