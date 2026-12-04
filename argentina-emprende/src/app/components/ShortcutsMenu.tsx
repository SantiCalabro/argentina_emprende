import React from "react";
import IShortcut from "../interfaces/IShortcut";
import ServicesIcon from "./icons/ServicesIcon";
import Shortcuts from "./Base Components/Shortcuts";
import RequestsIcon from "./icons/RequestsIcon";
import NewsIcon from "./icons/NewsIcon";
import PlusIcon from "./icons/PlusIcon";
import Marketplace from "./Marketplace";
import StoreIcon from "./icons/StoreIcon";
import MessageIcon from "./icons/MessageIcon";

export default function ShortcutsMenu() {
  const menu: IShortcut[] = [
    {
      icon: <ServicesIcon style="fill-primary" />,
      label: "Servicios",
      active: true,
      link: "/",
    },
    {
      icon: <RequestsIcon style="fill-primary" />,
      label: "Pedidos",
      active: true,
      link: "/",
    },
    {
      icon: <NewsIcon style="fill-primary" />,
      label: "Noticias",
      active: true,
      link: "/",
    },
    {
      icon: <PlusIcon style="fill-primary" />,
      label: "Publicar",
      active: true,
      link: "/",
    },
    {
      icon: <Marketplace style="fill-primary" />,
      label: "Compra-venta",
      active: false,
      link: "/",
    },
    {
      icon: <StoreIcon style="fill-primary" />,
      label: "Comercios",
      active: false,
      link: "/",
    },
    {
      icon: <MessageIcon style="fill-primary" />,
      label: "Conversación",
      active: false,
      link: "/",
    },
  ];
  return (
    <div className="flex items-center gap-6 pb-6 md:gap-14">
      {menu &&
        menu.map((el, i) => (
          <Shortcuts
            key={i}
            icon={el.icon}
            label={el.label}
            active={el.active}
            link={el.link}
          />
        ))}
    </div>
  );
}
