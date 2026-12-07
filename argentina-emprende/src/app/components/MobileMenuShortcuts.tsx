"use client";
import React, { useState } from "react";
import BaseMenuMobile from "./BaseMenuMobile";

export default function MobileMenuShortcuts() {
  const [sheet, setSheet] = useState("");

  const handleMenu = (action: string) => {
    if (action === "Close") {
      setSheet("");
    } else {
      setSheet(action);
    }
  };
  return (
    <div>
      <BaseMenuMobile handleMenu={handleMenu} activeSheet={sheet} />
    </div>
  );
}
