"use client";
import React, { useState, useRef, useEffect } from "react";
import Searchbar from "./Base Components/Searchbar";
import PublishButton from "./Base Components/Buttons/PublishButton";
import Notifications from "./Base Components/Notifications";
import UserAvatar from "./Base Components/UserAvatar";
import PublishComponent from "./PublishComponent";

export default function TopBar({
  handleFilter,
}: {
  handleFilter: (e: React.ChangeEvent<HTMLInputElement>, type: string) => void;
}) {
  const [active, setActive] = useState(false);
  const publishRef = useRef<HTMLDivElement>(null);

  const handleButton = () => {
    setActive(!active);
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        publishRef.current &&
        !publishRef.current.contains(e.target as Node)
      ) {
        setActive(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="hidden md:flex items-center w-full justify-between  relative">
      <Searchbar handleFilter={handleFilter} type="searchbar" />
      <div className="flex items-center gap-4 ">
        <PublishButton handleButton={handleButton} />
        <div
          ref={publishRef}
          className={`${active ? "absolute z-100 top-11 right-26 max-w-[300px]" : "hidden"}`}
        >
          <PublishComponent />
        </div>
        <Notifications notifications={4} style="fill-gray-2" />
        {/* <UserAvatar initials="SC" /> */}
      </div>
    </div>
  );
}
