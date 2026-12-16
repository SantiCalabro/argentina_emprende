"use client";
import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import Link from "next/link";

import ServiceCard from "../components/ServiceCard.tsx";
import fetchApi from "../utils/fetchApi.ts";
import ICategories from "../interfaces/ICategories.ts";
import IService from "../interfaces/IService.ts";
import ServiceFilters from "../components/ServiceFilters.tsx";
import ILocation from "../interfaces/ILocation.ts";

export default function Servicios() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<ICategories[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [services, setServices] = useState<IService[]>([]);
  const [serviceCards, setServiceCards] = useState<IService[]>(services);
  const [filters, setFilters] = useState({
    location: "",
    category: "",
    pricing: "",
    searchbar: "",
  });

  useEffect(() => {
    async function fetchCategories() {
      const apiCategories = await fetchApi("categories");
      const apiLocations = await fetchApi(
        "locations/community/e141d33f-b2e5-496a-9de8-8fb6d3408a26",
      );
      const locationNames = apiLocations.map((el: ILocation) => el.name);

      const apiServices = await fetchApi(
        "services/community/e141d33f-b2e5-496a-9de8-8fb6d3408a26",
      );
      setCategories(apiCategories);
      setLocations(locationNames);
      setServices(apiServices);
      setServiceCards(apiServices);
      setLoading(false);
    }
    fetchCategories();
    return () => {
      setCategories([]);
      setLocations([]);
      setServiceCards([]);
      setLoading(true);
    };
  }, []);

  const handleFilter = (
    e:
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLButtonElement>,

    type: string,
  ) => {
    const value = e.currentTarget.value;

    const newFilters =
      value === "clear"
        ? { category: "", location: "", pricing: "", searchbar: "" }
        : {
            ...filters,
            [type]: value === "all" ? "" : value,
          };
    setFilters(newFilters);
    const filtered = services.filter((el) => {
      const matchesSearchbar =
        !newFilters.searchbar || el.title.includes(value);

      const matchesCategory =
        !newFilters.category! || el.category_id === newFilters.category;
      const matchesLocation =
        !newFilters.location ||
        el.locations.some((location) => location.name === newFilters.location);
      return matchesCategory && matchesLocation && matchesSearchbar;
    });

    if (newFilters.pricing === "Más bajo") {
      filtered.sort((a, b) => a.price_from - b.price_from);
    } else if (newFilters.pricing === "Más alto") {
      filtered.sort((a, b) => b.price_from - a.price_from);
    }
    setServiceCards(filtered);
  };
  return (
    <>
      {loading === false ? (
        <div className="p-2 pb-30 md:p-6 flex flex-col gap-10">
          <TopBar handleFilter={handleFilter} />
          <div className="flex items-center md:items-end w-full justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-display font-bold text-dark">Servicios</h1>
              {services.length && (
                <p className="hidden md:block text-gray-2 text-body">
                  {services.length === 1
                    ? "1 servicio ofrecido"
                    : `${services.length} servicios ofrecidos`}{" "}
                  en La Costa
                </p>
              )}
            </div>
            <Link
              className=" h-fit px-6 py-3 text-caption font-bold text-dark border border-gray hover:bg-gradient-brand hover:border-gradient-brand hover:text-white transition duration-2500 flex items-center rounded-full"
              href="/publicar-servicio"
            >
              Ofrecer mis servicios
            </Link>
          </div>
          <div className="pb-2 md:p-0 flex items-center w-full overflow-x-auto md:overflow-visible gap-2">
            <button
              name="categories"
              value="all"
              onClick={(e) => handleFilter(e, "category")}
              className="flex grow shrink-0 md:grow-0  whitespace-nowrap items-center justify-center transition duration-250 px-3 py-2 border border-gray text-caption font-bold text-dark rounded-full bg-white hover:bg-soft-bg"
            >
              Todas
            </button>

            {categories.length > 0 &&
              categories.map((el) => (
                <button
                  key={el.id}
                  name="categories"
                  value={el.id}
                  onClick={(e) => handleFilter(e, "category")}
                  className="flex grow shrink-0 md:grow-0 whitespace-nowrap items-center justify-center transition duration-250 px-3 py-2 border border-gray text-caption font-bold text-dark rounded-full bg-white hover:bg-soft-bg"
                >
                  {el.name}
                </button>
              ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1 border border-gray rounded-lg p-6 ">
              <div className="head flex items-center ">
                <h3 className="text-h3 text-dark font-bold">Filtros</h3>
              </div>
              <ServiceFilters
                locations={locations}
                handleFilter={handleFilter}
              />
            </div>
            {serviceCards.length ? (
              <div className="md:col-span-3 ">
                <div className=" grid gap-4 grid-cols-1 md:grid-cols-3 md:overflow-visible overflow-x-scroll ">
                  {serviceCards.length &&
                    serviceCards.map((el, i) => (
                      <ServiceCard
                        key={i}
                        service={el}
                        category={
                          categories.find((cat) => cat.id === el.category_id)
                            ?.name || ""
                        }
                      />
                    ))}
                </div>
              </div>
            ) : (
              <div className="grid col-span-2 w-full h-full place-items-center">
                <h3>Sin resultados</h3>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>Cargando.</div>
      )}
    </>
  );
}
