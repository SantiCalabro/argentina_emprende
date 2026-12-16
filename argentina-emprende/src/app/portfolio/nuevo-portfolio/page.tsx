"use client";
import PrimaryButtons from "@/app/components/Base Components/Buttons/PrimaryButtons";
import InputText from "@/app/components/Base Components/InputText";
import Textarea from "@/app/components/Base Components/Textarea";
import MainTitleSection from "@/app/components/MainTitleSection";
import TopBar from "@/app/components/TopBar";

import imageExample from "../../assets/imagen-ejemplo.jpeg";
import PortfolioCard from "@/app/components/PortfolioCard";

export default function page() {
  return (
    <div className="p-6 flex flex-col gap-6">
      <TopBar handleFilter={() => {}} />
      <div className="grid grid-cols-4 gap-10">
        <div className="grid col-span-3 gap-10">
          <MainTitleSection
            title="Nuevo trabajo"
            overline="Mi portfolio"
            description="Mostrá un trabajo que hiciste con fotos reales. La primera foto es la portada."
          />{" "}
          <form action="">
            <div className="flex flex-col gap-6">
              <InputText
                label="Título del trabajo"
                placeholder="Ej.: Cambio de cañería de cocina"
              />
              <Textarea
                name="description"
                label="Descripción"
                placeholder="Qué problema había y cómo lo resolviste…"
                style="h-[120px]"
              />
              <div className="flex w-full justify-end">
                <PrimaryButtons
                  primaryLabel="Guardar trabajo"
                  secondaryLabel="Cancelar"
                />
              </div>
            </div>
          </form>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-overline uppercase font-bold text-primary">
            Así se ve en tu perfil
          </span>
          <PortfolioCard
            image={imageExample}
            title="Cambio de cañería de cocina"
            date="noviembre 2026"
            pics={3}
          />
        </div>
      </div>
    </div>
  );
}
