"use client";
import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import MainTitleSection from "../components/MainTitleSection";
import InputText from "../components/Base Components/InputText";
import fetchApi from "../utils/fetchApi";
import ICategories from "../interfaces/ICategories";
import Input from "../components/Base Components/Input";
import Textarea from "../components/Base Components/Textarea";
import ILocation from "../interfaces/ILocation";
import CheckboxButton from "../components/Base Components/Buttons/CheckboxButton";
import PrimaryButtons from "../components/Base Components/Buttons/PrimaryButtons";
import ServiceCard from "../components/ServiceCard";

export default function page() {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [locations, setLocations] = useState<IActiveLocation[]>([]);

  interface IActiveLocation extends ILocation {
    active: boolean;
  }

  useEffect(() => {
    async function fetchData() {
      const results = await fetchApi("categories");
      const locationsApi = await fetchApi(
        "locations/community/e141d33f-b2e5-496a-9de8-8fb6d3408a26",
      );
      results.map((el: ICategories) => {
        setCategories((prev) => [...prev, el.name]);
      });

      setLocations(
        locationsApi.map((el: IActiveLocation) => ({ ...el, active: false })),
      );

      setLoading(false);
      return () => {
        setCategories([]);

        setLocations([]);
        setLoading(true);
      };
    }
    fetchData();
  }, []);

  const handleCheckbox = (e: React.MouseEvent<HTMLInputElement>) => {
    const targetName = e.currentTarget.name;
    const filtered = locations.find((el) => el.name === targetName);
    if (!filtered) return;

    setLocations((prev) =>
      prev.map((el) =>
        el.name === targetName ? { ...el, active: !el.active } : el,
      ),
    );
  };
  return (
    <div className="p-6 flex flex-col gap-6">
      <TopBar handleFilter={() => {}} />
      <div className="grid grid-cols-4 gap-10">
        <div className="grid col-span-3">
          <MainTitleSection
            title="Creá una ficha de servicio"
            description="Es lo que ven los vecinos cuando buscan en Servicios."
            overline="Nuevo servicio"
          />
          <div className="flex flex-wrap gap-6 justify-between">
            <InputText
              label="Título"
              placeholder="Ej.: Reparación de pérdidas y destapaciones"
              width="w-full"
            />
            <Input
              label="Categoría"
              defaultOption="Selecciona una categoría"
              options={categories}
              type="categories"
              handleFilter={() => {}}
              width="w-[48%]"
              description="Solo tus categorías: Plomería y Gasista"
            />
            <InputText
              label="Precio desde (opcional)"
              placeholder="$15.000"
              width="w-[48%]"
              description="Un precio orientativo ayuda a que te contacten."
            />
            <Textarea
              name="job-description"
              label="Descripción"
              placeholder="Contá qué incluye, cómo trabajás y en qué horarios…"
              width="w-full"
              style="h-[100px]"
            />
            <div className="flex flex-col gap-2">
              <span className="text-dark font-bold text-body-sm">
                ¿Dónde trabajás?
              </span>
              <div className="flex gap-2 flex-wrap">
                {locations &&
                  locations.map((el, i) => (
                    <CheckboxButton
                      key={i}
                      name={el.name}
                      id={el.id}
                      handleCheckbox={(e) => handleCheckbox(e)}
                      active={el.active}
                    />
                  ))}
              </div>
              <p className="text-caption text-gray-2 mt-2">
                Si no elegís ninguna localidad, el servicio aparece en toda la
                comunidad.
              </p>
            </div>
            <div className="flex w-full justify-end mt-2">
              <PrimaryButtons
                primaryLabel="Cancelar"
                secondaryLabel="Guardar servicio"
              />
            </div>
          </div>
        </div>
        <div className="grid col-span-1">
          <span className="text-overline text-primary uppercase font-bold">
            Así se ve tu ficha
          </span>
          {/* <ServiceCard /> */}
        </div>
      </div>
    </div>
  );
}
