import IOption from "../interfaces/IOption";
import Option from "./Base Components/Option";
import MessageIcon from "./icons/MessageIcon";
import RequestsIcon from "./icons/RequestsIcon";
import ServicesIcon from "./icons/ServicesIcon";
import Marketplace from "./Marketplace";

export default function PublishComponent() {
  const options: IOption[] = [
    {
      label: "Un servicio",
      icon: <ServicesIcon style="fill-primary w-5 h-5" />,
      description: "Creá una ficha de lo que ofrecés",
      link: "/publish-service",
      active: true,
    },
    {
      label: "Un pedido",
      icon: <RequestsIcon style="fill-primary w-5 h-5" />,
      description: "Contá qué necesitás y recibí postulaciones",
      link: "/publish-request",
      active: true,
    },
    {
      label: "Un producto",
      icon: <Marketplace style="fill-disabled w-5 h-5" />,
      description: "Vendé algo en tu comunidad",
      link: "/publish-item",
      active: false,
    },
    {
      label: "Una publicación   ",
      icon: <MessageIcon style="fill-disabled w-5 h-5" />,
      description: "Compartí algo en el feed",
      link: "/publish-post",
      active: false,
    },
  ];
  return (
    <div className="absolute bottom-0 left-0 z-100 md:relative rounded-md bg-white border border-gray flex flex-col p-6 pb-28 md:pb-3 md:p-3 gap-3 w-full md:w-fit  shadow-[0_2px_8px_0_rgba(61,0,87,0.06)]">
      <p className="uppercase text-overline text-gray-2 font-bold md:mb-0">
        ¿Qué querés publicar?
      </p>
      <div className="flex flex-col gap-2">
        {options && options.map((el, i) => <Option key={i} props={el} />)}
      </div>
    </div>
  );
}
