import React from "react";
import HeaderCommunity from "./Base Components/HeaderCommunity";
import MenuList from "./MenuList";
import OffersServices from "./OffersServices";
import MenuToggle from "./Base Components/MenuToggle";

export default function OffCanvasMenu({
  handleNav,
  activeNav,
}: {
  handleNav: () => void;
  activeNav: boolean;
}) {
  return (
    <div className="fixed max-h-[100vh] overflow-y-scroll gap-6 py-6 flex flex-col w-full h-full z-999 bg-gradient-nav top-0 left-0">
      <div className="px-6 flex justify-between items-center">
        <HeaderCommunity community="La Costa" />
        <MenuToggle handleNav={handleNav} activeNav={activeNav} />
      </div>

      <div className="flex flex-col gap-3 px-3">
        <div className="explorar flex flex-col w-full  ">
          <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
            Explorar
          </span>
          <div className="flex flex-col gap-1">
            <MenuList section="Explorar" />
          </div>
        </div>

        <div className="explorar flex flex-col w-full ">
          <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
            Mi espacio
          </span>
          <div className="flex flex-col gap-1">
            <MenuList section="Mi espacio" />
          </div>
        </div>
      </div>
      <div className="px-3 gap-4 flex flex-col">
        <OffersServices />
      </div>
    </div>
  );
}
