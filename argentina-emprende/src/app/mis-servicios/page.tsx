"use client";
import React from "react";
import TopBar from "../components/TopBar";
import Image from "next/image";
import ImageExample from "../assets/imagen-ejemplo.jpeg";
import MarkerIcon from "../components/icons/MarkerIcon";
import IconWithLabel from "../components/Base Components/IconWithLabel";
import HorizontalService from "../components/HorizontalService";
import Chip from "../components/Base Components/Chip";
import SwitchToggle from "../components/Base Components/SwitchToggle";

export default function page() {
  const handleFilter = () => {};
  return (
    <div className="p-6 flex flex-col gap-10">
      <TopBar handleFilter={handleFilter} />
      <div className="grid grid-cols-4 gap-6">
        <div className="grid col-span-3  gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="font-bold text-h1 text-dark">Mis servicios</h1>
            <p className="text-gray-2 text-body">
              Tus fichas visibles para la comunidad de La Costa
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-[250px] p-4 h-full border border-gray rounded-lg flex flex-col gap-1">
              <h2 className="text-h2 font-bold text-dark">2</h2>
              <span className="text-body-sm text-gray-2">activos</span>
            </div>
            <div className="w-[250px] p-4 h-full border border-gray rounded-lg flex flex-col gap-1">
              <h2 className="text-h2 font-bold text-dark">1</h2>
              <span className="text-body-sm text-gray-2">pausado</span>
            </div>
            <div className="w-[250px] p-4 h-full border border-gray rounded-lg flex flex-col gap-1">
              <h2 className="text-h2 font-bold text-dark">0</h2>
              <span className="text-body-sm text-gray-2">
                ocultos por moderación
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <label className="px-4 py-2 border border-gray rounded-full font-bold text-body ">
              <input
                type="radio"
                name="grupo"
                value="Todos"
                // checked={seleccion === 'opcion1'}
                // onChange={manejarCambio}
              />
              Todos
            </label>

            <label className="px-4 py-2 border border-gray rounded-full font-bold text-body ">
              <input
                type="radio"
                name="grupo"
                value="Activos"
                // checked={seleccion === 'opcion2'}
                // onChange={manejarCambio}
              />
              Activos
            </label>
            <label className="px-4 py-2 border border-gray rounded-full font-bold text-body ">
              <input
                type="radio"
                name="grupo"
                value="Activos"
                // checked={seleccion === 'opcion2'}
                // onChange={manejarCambio}
              />
              Pausados
            </label>
          </div>
          <HorizontalService
            image={ImageExample}
            state="active"
            serviceTitle="Reparación de pérdidas y destapaciones"
            category="Gasista"
          />
          <HorizontalService
            image={ImageExample}
            state="active"
            serviceTitle="Reparación de pérdidas y destapaciones"
            category="Gasista"
          />
          <HorizontalService
            image={ImageExample}
            state="active"
            serviceTitle="Reparación de pérdidas y destapaciones"
            category="Gasista"
          />
        </div>
        <div className="grid col-span-1 ">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col rounded-lg overflow-hidden border border-gray h-fit">
              <div className="flex flex-col w-full gap-4 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-[50px] h-[50px] border-2 border-white bg-soft-pink flex justify-center items-center font-bold text-primary text-h4 uppercase rounded-full ">
                    JP
                  </div>
                  <h3 className="text-dark font-bold text-h3">Juan Pérez</h3>
                </div>
                <div className="p-4 rounded-lg bg-soft-pink flex items-center justify-between">
                  <div className="flex flex-col gap-1 max-w-[150px]">
                    <span className="font-bold text-dark text-title">
                      Disponible
                    </span>
                    <p className="text-gray-2 text-caption">
                      Tus servicios aparecen en las búsquedas
                    </p>
                  </div>
                  <SwitchToggle label="" style="" />
                </div>
                <div className="flex gap-2 ">
                  <Chip label="Plomería" type="category" />
                  <Chip label="Gasista" type="category" />
                </div>
                <button className="font-bold text-primary text-body w-fit">
                  Editar perfil
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
