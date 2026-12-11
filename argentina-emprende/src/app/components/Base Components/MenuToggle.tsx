import CloseIcon from "../icons/CloseIcon";
import MenuIcon from "../icons/MenuIcon";

export default function MenuToggle({
  handleNav,
  activeNav,
}: {
  handleNav: () => void;
  activeNav: boolean;
}) {
  return (
    <div
      onClick={handleNav}
      className=" bg-white/20 md:bg-soft-bg w-9 h-9 md:w-7 md:h-7 rounded-full flex items-center justify-center"
    >
      {activeNav ? (
        <CloseIcon handleMenu={handleNav} style="fill-white" />
      ) : (
        <MenuIcon style="fill-white" />
      )}
    </div>
  );
}
