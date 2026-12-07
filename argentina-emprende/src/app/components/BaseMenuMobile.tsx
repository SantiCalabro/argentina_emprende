"use client";
import React, { useState } from "react";
import MobileMenuItem from "./Base Components/MobileMenuItem";
import HomeIcon from "./icons/HomeIcon";
import PlusIcon from "./icons/PlusIcon";
import LikeIcon from "./icons/LikeIcon";
import UsersIcon from "./icons/UsersIcon";
import PublishComponent from "./PublishComponent";

export default function BaseMenuMobile({
  handleMenu,
  activeSheet,
}: {
  activeSheet: string;
  handleMenu: (action: string) => void;
}) {
  return (
    <>
      {activeSheet === "Publicar" && (
        <div
          onClick={() => handleMenu("Close")}
          className="z-100 fixed top-0 left-0 bg-primary/50 w-full h-[100vh]"
        >
          <div onClick={(e) => e.stopPropagation()}>
            <PublishComponent />
          </div>
        </div>
      )}

      <div className="fixed bottom-0 z-900 p-6 pt-3 justify-between md:hidden flex items-end w-full bg-white border border-t-gray">
        <MobileMenuItem
          handleMenu={handleMenu}
          active={true}
          label="Inicio"
          link="/"
          icon={<HomeIcon style="fill-primary" />}
        />
        <MobileMenuItem
          handleMenu={handleMenu}
          active={false}
          label="Explorar"
          link="/explorar"
          icon={<HomeIcon style="fill-primary" />}
        />
        <MobileMenuItem
          handleMenu={handleMenu}
          active={false}
          label="Publicar"
          link="/"
          icon={<PlusIcon style="fill-white w-5 h-5" />}
        />
        <MobileMenuItem
          handleMenu={handleMenu}
          active={false}
          label="Favoritos"
          link="/favoritos"
          icon={
            <LikeIcon
              active={false}
              styleActive="fill-primary"
              styleInactive="fill-primary"
            />
          }
        />
        <MobileMenuItem
          handleMenu={handleMenu}
          active={false}
          label="Perfil"
          link="/mi-perfil"
          icon={<UsersIcon style="fill-primary" />}
        />
      </div>
    </>
  );
}
