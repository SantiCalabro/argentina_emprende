import INavigation from "../interfaces/INavigation";
import HomeIcon from "./icons/HomeIcon";
import ServicesIcon from "./icons/ServicesIcon";
import RequestsIcon from "./icons/RequestsIcon";
import NewsIcon from "./icons/NewsIcon";
import Marketplace from "./Marketplace";
import StoreIcon from "./icons/StoreIcon";
import MessageIcon from "./icons/MessageIcon";
import SendIcon from "./icons/SendIcon";
import LikeIcon from "./icons/LikeIcon";
import DesktopMenuItem from "./DesktopMenuItem";

export default function MenuList({ section }: { section: string }) {
  const navLinks: INavigation[] = [
    {
      label: "Inicio",
      section: "Explorar",
      isActive: true,
      link: "/",
      icon: <HomeIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Servicios",
      section: "Explorar",
      isActive: true,
      link: "/servicios",
      icon: <ServicesIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Trabajos",
      section: "Explorar",
      isActive: true,
      link: "/trabajos",
      icon: <RequestsIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Noticias",
      section: "Explorar",
      isActive: true,
      link: "/noticias",
      icon: <NewsIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Compra-venta",
      section: "Explorar",
      isActive: false,
      link: "/compra-venta",
      icon: <Marketplace style="fill-white/50 w-5 h-5" />,
    },
    {
      label: "Comercios",
      section: "Explorar",
      isActive: false,
      link: "/comercios",
      icon: <StoreIcon style="fill-white/50 w-5 h-5" />,
    },
    {
      label: "Conversaciones",
      section: "Explorar",
      isActive: false,
      link: "/conversaciones",
      icon: <MessageIcon style="fill-white/50 w-5 h-5" />,
    },
    {
      label: "Mis pedidos",
      section: "Mi espacio",
      isActive: true,
      link: "/mis-pedidos",
      icon: <RequestsIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Mis postulaciones",
      section: "Mi espacio",
      isActive: true,
      link: "/postulaciones",
      icon: <SendIcon style="fill-white w-5 h-5" />,
    },
    {
      label: "Favoritos",
      section: "Mi espacio",
      isActive: true,
      link: "/favoritos",
      icon: (
        <LikeIcon
          styleActive=""
          active={false}
          styleInactive="fill-white w-5 h-5"
        />
      ),
    },
  ];
  return (
    <div className="flex flex-col gap-1">
      {navLinks &&
        navLinks.map(
          (el, i) =>
            el.section === section && <DesktopMenuItem element={el} key={i} />,
        )}
    </div>
  );
}
