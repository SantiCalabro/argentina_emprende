import DesktopMenuItem from "./DesktopMenuItem";
import MenuList from "./MenuList";
import OffersServices from "./OffersServices";

export default function DesktopMenu() {
  return (
    <div className=" hidden md:flex justify-between h-[100vh] sticky top-0 w-[265px] flex flex-col py-6 gap-6">
      <div className="flex flex-col gap-6">
        <div className="header flex items-center gap-4 px-6">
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
        <div className="flex flex-col gap-3">
          <div className="explorar flex flex-col w-full px-3  ">
            <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
              Explorar
            </span>
            <div className="flex flex-col gap-1">
              <MenuList section="Explorar" />
            </div>
          </div>

          <div className="explorar flex flex-col w-full px-3 ">
            <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
              Mi espacio
            </span>
            <div className="flex flex-col gap-1">
              <MenuList section="Mi espacio" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-3 gap-4 flex flex-col sticky bottom-0">
        <OffersServices />
      </div>
    </div>
  );
}
