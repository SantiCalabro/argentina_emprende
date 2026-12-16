import React from "react";
import Input from "./Base Components/Input";

export default function ServiceFilters({
  locations,
  categories,
  handleFilter,
}: {
  locations?: string[];
  categories?: string[];
  handleFilter: (
    e:
      | React.ChangeEvent<HTMLSelectElement>
      | React.MouseEvent<HTMLButtonElement>,
    type: string,
  ) => void;
}) {
  return (
    <div className="filters flex flex-col mt-6 gap-6 ">
      {locations && (
        <Input
          options={locations}
          label="Localidades"
          defaultOption="Todas"
          handleFilter={handleFilter}
          type={"location"}
        />
      )}
      {categories && (
        <Input
          options={categories}
          label="Categorías"
          defaultOption="Todas"
          handleFilter={handleFilter}
          type={"location"}
        />
      )}
      <Input
        options={["Más bajo", "Más alto"]}
        label="Ordenar por precio"
        defaultOption="Aleatorio"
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
