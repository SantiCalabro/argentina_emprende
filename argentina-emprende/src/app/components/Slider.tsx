import Image from "next/image";
import Link from "next/link";
import imageExample from "../assets/imagen-ejemplo.jpeg";
import ISlide from "../interfaces/ISlide";

export default function Slider({
  slide,
  handleSlide,
}: {
  slide: ISlide;
  handleSlide: () => void;
}) {
  return (
    <div className="flex items-center justify-center p-10 rounded-xl bg-gradient-brand w-full gap-20">
      <div className="copies flex flex-col gap-4 w-full">
        <p className="text-soft-pink uppercase gap-2 text-overline">
          {slide.source}
        </p>
        <h2 className="font-bold text-white text-h1">{slide.title}</h2>
        <p className="text-body text-soft-pink">{slide.paragraph}</p>
        <button
          className="p-10 rounded-full cursor-pointer bg-white"
          onClick={handleSlide}
        >
          Test
        </button>
        <Link
          href="/noticias/guia-temporada"
          className="bg-white px-4 py-2 rounded-full text-primary w-fit font-bold transition duration-250 cursor-pointer border border-white hover:bg-transparent hover:text-white"
        >
          Ver la guía
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-lg w-full h-[270px]">
        <Image
          src={imageExample}
          alt="Lorem ipsum"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
