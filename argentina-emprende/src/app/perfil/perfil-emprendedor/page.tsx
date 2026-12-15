"use client";
import Input from "@/app/components/Base Components/Input";
import SwitchToggle from "@/app/components/Base Components/SwitchToggle";
import Textarea from "@/app/components/Base Components/Textarea";
import MarkerIcon from "@/app/components/icons/MarkerIcon";
import MainTitleSection from "@/app/components/MainTitleSection";
import TopBar from "@/app/components/TopBar";
import ICategories from "@/app/interfaces/ICategories";
import fetchApi from "@/app/utils/fetchApi";
import React, { useEffect, useState } from "react";

export default function page() {
  const [categories, setCategories] = useState<ICategories[]>([]);
  const [loading, setLoading] = useState(false);
  const handleFilter = () => {};
  useEffect(() => {
    async function fetchData() {
      const allCategories = await fetchApi("categories");
      console.log(allCategories);
      setCategories(allCategories);
      setLoading(true);
    }

    fetchData();
    return () => {
      setCategories([]);
      setLoading(false);
    };
  }, []);
  return (
    <div className="flex flex-col p-6 gap-10">
      <TopBar handleFilter={handleFilter} />
      <div className="grid grid-cols-4 gap-6">
        <form action="" className="grid col-span-3  gap-6">
          <MainTitleSection
            title="Contá qué hacés"
            description="Con tu perfil activo aparecés en Servicios, podés crear fichas y
              postularte a pedidos de tus categorías."
            overline="Perfil emprendedor"
          />

          <Textarea
            label="Descripción"
            name="description"
            placeholder="Ej.: Soy plomero matriculado, trabajo en toda La Costa hace 10 años…"
            style="h-[130px]"
          />
          <div className="flex flex-col gap-2">
            <span className="text-dark font-bold text-body-sm">Categorías</span>
            <div className="flex gap-2 ">
              {categories &&
                categories.map((el, i) => (
                  <div className="flex " key={i}>
                    <input
                      className=""
                      type="checkbox"
                      name={el.name}
                      id={el.id}
                    />
                    <label className="cursor-pointer z-10" htmlFor={el.id}>
                      {el.name}
                    </label>
                  </div>
                ))}
            </div>
            <p className="text-gray-2">
              Elegí hasta 3. Solo vas a poder crear servicios y postularte a
              pedidos de estas categorías.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-dark font-bold text-body-sm">WhatsApp</span>
            <input
              className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
              type="text"
              value=""
              placeholder="+54 9 2252 000000"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-dark font-bold text-body-sm">
              Currículum (opcional)
            </span>
            <input type="file" value="" id="upload-cv" />

            <label htmlFor="upload-cv" className="cursor-pointer">
              <div className="flex items-center justify-between border border-gray bg-soft-bg p-4 rounded-md">
                <div className="flex items-center gap-2">
                  <MarkerIcon style="fill-primary" />
                  <div className="flex flex-col">
                    <h4 className="text-title font-bold text-dark">
                      Subí tu CV en PDF
                    </h4>
                    <p className="body-sm text-gray-2">
                      Hasta 5 MB. Se muestra en tu perfil público.
                    </p>
                  </div>
                </div>
                <div className=" cursor-pointer bg-white px-4 py-2 rounded-full border border-gray font-bold text-body hover:bg-soft-pink transition duration-250 z-10">
                  Elegir archivo
                </div>
              </div>
            </label>
          </div>
          <div className="flex justify-between p-6 rounded-md border border-gray">
            <div className="flex flex-col gap-2">
              <span className="text-dark font-bold text-body-sm">
                Disponible para trabajar
              </span>
              <p className="body-sm text-gray-2">
                Si lo apagás, tus servicios dejan de aparecer en las búsquedas.
              </p>
            </div>
            <SwitchToggle label="" style="" />
          </div>
          <div className="flex gap-2 justify-end z-10">
            <button className="cursor-pointer px-4 py-2 rounded-full font-bold border border-gray hover:bg-gray transition duration-250 text-dark">
              Cancelar
            </button>
            <button className="cursor-pointer px-4 py-2 rounded-full font-bold border border-primary bg-primary hover:bg-transparent transition duration-250 text-white hover:text-primary">
              Activar perfil
            </button>
          </div>
        </form>
        <div className="grid col-span-1 ">
          <div className="flex flex-col gap-6">
            <span className="uppercase text-overline text-gray-2 font-bold">
              Así te van a ver
            </span>
            <div className="flex flex-col rounded-lg overflow-hidden border border-gray h-fit">
              <div className="banner h-[100px] bg-gradient-brand"></div>
              <div className="flex flex-col w-full gap-2 p-5">
                <div className="w-[72px] h-[72px] border-2 border-white bg-soft-pink flex justify-center items-center font-bold text-primary text-h4 uppercase rounded-full mt-[-40px]">
                  MG
                </div>
                <h3 className="text-dark font-bold text-h3">María González</h3>
                <div className="flex gap-2 ">
                  <span className="flex text-tag text-success px-3 py-1 rounded-full bg-success-light">
                    Disponible
                  </span>
                  <span className="flex text-tag px-3 py-1 rounded-full bg-soft-pink text-primary">
                    Plomería
                  </span>
                  <span className="flex text-tag px-3 py-1 rounded-full bg-soft-pink text-primary">
                    Gasista
                  </span>
                </div>
                <p className="text-gray-2 text-body-sm mt-2">
                  Tu descripción va a aparecer acá.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
