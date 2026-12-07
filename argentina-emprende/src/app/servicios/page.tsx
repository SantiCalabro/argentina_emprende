"use client";
import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import Link from "next/link";
import Input from "../components/Base Components/Input";
import SwitchToggle from "../components/Base Components/SwitchToggle";
import ServiceCard from "../components/ServiceCard.tsx";
import fetchApi from "../utils/fetchApi.ts";
import ICategories from "../interfaces/ICategories.ts";
import ILocation from "../interfaces/Ilocation.ts";
import IService from "../interfaces/IService.ts";

export default function Servicios() {
  const [categories, setCategories] = useState<ICategories[]>([]);
  const [locations, setLocations] = useState<ILocation[]>([]);
  const [services, setServices] = useState<IService[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      const apiCategories = await fetchApi("categories");
      const apiLocations = await fetchApi("locations");
      const apiServices = await fetchApi(
        "services/community/a01e013f-5553-4560-a07f-d7bed2c431d0",
      );
      setCategories(apiCategories);
      setLocations(apiLocations);
      setServices(apiServices);
      console.log(apiServices);
    }
    fetchCategories();
    return () => {
      setCategories([]);
    };
  }, []);

  const orderBy: string[] = [
    "Mejor calificados",
    "Más reseñas",
    "Más recientes",
    "Menor precio",
    "Mayor precio",
  ];
  return (
    <div className="p-6 flex flex-col gap-10">
      <TopBar />
      <div className="flex items-end w-full justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-display font-bold text-dark">Servicios</h1>
          {services.length && (
            <p className="text-gray-2 text-body">
              {services.length === 1
                ? "1 servicio ofrecido"
                : `${services.length} "servicios ofrecidos"`}{" "}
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
      <div className="flex items-center w-full gap-2">
        {categories.length &&
          categories.map((el, i) => (
            <button
              key={i}
              className="transition duration-250 px-3 py-2 border border-gray text-caption font-bold text-dark rounded-full bg-white hover:bg-soft-bg"
            >
              {el.name}
            </button>
          ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 border border-gray rounded-xl p-4 ">
          <div className="head flex items-center ">
            <h3 className="text-h3 text-dark font-bold">Filtros</h3>
          </div>
          <div className="filters flex flex-col mt-6 gap-6 ">
            <Input
              options={locations}
              label="Localidades"
              defaultOption="Todas"
            />
            {/* <Input options={orderBy} label="Ordenar por" defaultOption="" /> */}

            <SwitchToggle style="justify-between" label="Solo disponibles" />
            <button className="font-bold text-caption text-primary text-left">
              Limpiar filtros
            </button>
          </div>
        </div>
        <div className="md:col-span-3 ">
          <div className=" grid gap-4 grid-cols-1 md:grid-cols-3 md:overflow-visible overflow-x-scroll ">
            {services &&
              services.map((el, i) => <ServiceCard key={i} service={el} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
