import Image from "next/image";
import Link from "next/link";
import imageExample from "../assets/imagen-ejemplo.jpeg";
import ISlide from "../interfaces/ISlide";

export default function Slider({
  slide,
  handleSlide,
}: {
  slide: ISlide;
  handleSlide: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div className="relative flex  items-center justify-center p-6 md:p-10 rounded-xl bg-gradient-brand w-full h-full gap-10">
      <button
        name="prev"
        className=" p-1 md:p-2 absolute left-[-20px] rounded-full cursor-pointer bg-soft-pink transform rotate-180"
        onClick={handleSlide}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24px"
          width="24px"
          fill="#1a1a1a"
        >
          <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z" />
        </svg>
      </button>
      <div className="copies flex flex-col gap-4 w-full">
        <p className="text-soft-pink uppercase gap-2 text-overline">
          {slide.source}
        </p>
        <h2 className="font-bold text-white text-h1">{slide.title}</h2>
        <p className="hidden md:block text-body text-soft-pink">
          {slide.paragraph}
        </p>

        <Link
          href="/noticias/guia-temporada"
          className="bg-white px-4 py-2 rounded-full text-primary w-fit font-bold transition duration-250 cursor-pointer border border-white hover:bg-transparent hover:text-white"
        >
          Ver la guía
        </Link>
      </div>

      <div className="relative  max-sm:hidden overflow-hidden rounded-lg w-full h-full">
        <Image
          src={imageExample}
          alt="Lorem ipsum"
          fill
          className="object-cover"
        />
      </div>
      <button
        name="next"
        className="p-1 md:p-2 absolute right-[-20px] rounded-full cursor-pointer bg-soft-pink"
        onClick={handleSlide}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24px"
          width="24px"
          fill="#1a1a1a"
        >
          <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z" />
        </svg>
      </button>
    </div>
  );
}
