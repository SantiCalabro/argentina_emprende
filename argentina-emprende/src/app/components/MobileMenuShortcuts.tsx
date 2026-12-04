"use client";
import React, { useState } from "react";
import BaseMenuMobile from "./BaseMenuMobile";
import MobileLocationsSheet from "./MobileLocationsSheet";

export default function MobileMenuShortcuts() {
  const [sheet, setSheet] = useState("");

  const handleMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.name === "Close") {
      setSheet("");
    } else {
      setSheet(e.currentTarget.name);
    }
  };
  return (
    <div>
      <BaseMenuMobile handleMenu={handleMenu} />
      {sheet === "Publicar" && <MobileLocationsSheet handleMenu={handleMenu} />}
    </div>
  );
}
