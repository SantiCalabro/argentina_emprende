import React from "react";
import SearchIcon from "../icons/SearchIcon";

export default function Searchbar({
  handleFilter,
  type,
}: {
  handleFilter: (e: React.ChangeEvent<HTMLInputElement>, type: string) => void;
  type: string;
}) {
  return (
    <>
      <div className="bg-soft-bg rounded-full px-6 py-2 flex items-center gap-2 w-full md:w-[520px]">
        <SearchIcon style="fill-gray-2" />
        <input
          onChange={(e) => handleFilter(e, type)}
          className="w-full"
          type="text"
          placeholder="Buscar servicios, pedidos o vecinos…"
        />
      </div>
    </>
  );
}
