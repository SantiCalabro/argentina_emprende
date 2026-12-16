"use client";
import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import MainTitleSection from "../components/MainTitleSection";
import Link from "next/link";
import ServicesIcon from "../components/icons/ServicesIcon";
import SwitchToggle from "../components/Base Components/SwitchToggle";
import ServiceFilters from "../components/ServiceFilters";
import ICategories from "../interfaces/ICategories";
import fetchApi from "../utils/fetchApi";
import ILocation from "../interfaces/ILocation";
import RequestCard from "../components/RequestCard";
import IJob from "../interfaces/IJob";

export default function page() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [jobs, setJobs] = useState<IJob[]>([]);

  // const [filters, setFilters] = useState({
  //   location: "",
  //   category: "",
  //   pricing: "",
  //   searchbar: "",
  // });

  useEffect(() => {
    async function fetchCategories() {
      const apiCategories = await fetchApi("categories");
      const apiLocations = await fetchApi(
        "locations/community/e141d33f-b2e5-496a-9de8-8fb6d3408a26",
      );
      const apiJobs = await fetchApi(
        "jobs/location/8a0248b7-9b0a-4548-ae3c-c16bfd2d2e47",
      );
      const locationNames = apiLocations.map((el: ILocation) => el.name);
      const categorynames = apiCategories.map((el: ICategories) => el.name);

      setCategories(categorynames);
      setLocations(locationNames);
      setJobs(apiJobs);
      setLoading(false);
    }
    fetchCategories();
    return () => {
      setCategories([]);
      setLocations([]);
      setLoading(true);
    };
  }, []);
  return (
    <div className="p-6 flex flex-col gap-6">
      <TopBar handleFilter={() => {}} />
      <div className="flex justify-between items-center gap-10">
        <MainTitleSection
          title="Trabajos"
          description="34 pedidos abiertos en La Costa"
        />
        <Link
          href="/trabajo/publicar-trabajo"
          className="px-4 py-2 font-bold text-white bg-primary rounded-full border border-primary hover:bg-transparent hover:text-primary w-fit transition duration-250"
        >
          Publicar un trabajo
        </Link>
      </div>
      <div className="flex items-center p-4 rounded-lg bg-soft-pink/50 justify-between">
        <div className="flex items-center gap-3 ">
          <div className="flex w-[50px] h-[50px] items-center justify-center bg-soft-pink rounded-md p-2">
            <ServicesIcon style="fill-primary" />
          </div>
          <div className="flex flex-col">
            <p className="text-body font-bold text-dark">
              Estás viendo pedidos de tus categorías
            </p>
            <p className="text-body-sm text-dark">
              Plomería y Gasista. Solo podés postularte a pedidos de estas
              categorías.
            </p>
          </div>
        </div>
        <SwitchToggle label="Solo mis categorías" style="" />
      </div>
      <div className="grid grid-cols-4 gap-10">
        <div className="md:col-span-1 border border-gray rounded-lg p-6 ">
          <div className="head flex items-center ">
            <h3 className="text-h3 text-dark font-bold">Filtros</h3>
          </div>
          <ServiceFilters
            locations={locations}
            categories={categories}
            handleFilter={() => {}}
          />
        </div>
        {jobs &&
          jobs.map((el, i) => (
            <div key={i}>
              <RequestCard request={el} />
            </div>
          ))}{" "}
      </div>
    </div>
  );
}
