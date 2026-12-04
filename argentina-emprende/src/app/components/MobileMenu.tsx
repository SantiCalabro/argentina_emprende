import React from "react";
import Notifications from "./Base Components/Notifications";
import Searchbar from "./Base Components/Searchbar";

export default function MobileMenu() {
  return (
    <div className="md:hidden  bg-violet rounded-b-lg  p-6 gap-4 flex flex-col">
      <div className="flex justify-between items-center">
        <div className="header flex items-center gap-4">
          <div className="bg-highlight text-background w-[40px] h-[40px] flex items-center justify-center rounded-sm">
            EV
          </div>
          <div className="flex flex-col">
            <p className="text-soft-pink uppercase font-bold text-caption">
              Entre vecinos
            </p>
            <span className="font-bold text-h3 text-background">La Costa</span>
          </div>
        </div>
        <Notifications notifications={4} style="fill-gray" />
      </div>
      <h1 className="text-h1 text-white font-bold">Hola, María</h1>
      <Searchbar />
    </div>
  );
}
