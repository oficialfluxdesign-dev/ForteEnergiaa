import { useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import residencial from "../assets/solutions/residencial.png";

const SOLUTIONS = [
  {
    number: "01",
    title: "Energia Solar Residencial",
    image: residencial,
    to: "/solucoes/residencial",
  },
  {
    number: "02",
    title: "Energia Solar para Empresas",
    image: residencial,
    to: "/solucoes/residencial",
  },
  {
    number: "03",
    title: "Sistemas Fotovoltaicos",
    image: residencial,
    to: "/solucoes/residencial",
  },
  {
    number: "04",
    title: "Energia Solar Rural",
    image: residencial,
    to: "/solucoes/residencial",
  },
];

export default function Solutions() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".solution-title", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".solution-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    const amount = sliderRef.current.clientWidth * 0.75;

    sliderRef.current.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="
        overflow-hidden
        py-[90px]
        sm:py-[100px]
        lg:py-[120px]
      "
    >
      <div className="mx-auto max-w-[1230px]">
        {/* =====================================================
            HEADER
        ====================================================== */}
        <div
          className="
            mb-[45px]
            flex
            items-center
            justify-between
            px-5
            sm:px-6
            lg:px-0
          "
        >
          <h2
            className="
              solution-title
              text-[28px]
              font-medium
              leading-none
              tracking-[-0.035em]
              text-[#171717]
              sm:text-[30px]
            "
          >
            Nossas soluções
          </h2>

          {/* SETAS */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => scrollSlider("prev")}
              aria-label="Soluções anteriores"
              className="
                group
                flex
                h-7
                w-7
                items-center
                justify-center
                text-[#171717]
                transition-opacity
                hover:opacity-50
              "
            >
              <ArrowLeft
                size={17}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollSlider("next")}
              aria-label="Próximas soluções"
              className="
                group
                flex
                h-7
                w-7
                items-center
                justify-center
                text-[#171717]
                transition-opacity
                hover:opacity-50
              "
            >
              <ArrowRight
                size={17}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        {/* =====================================================
            SLIDER
        ====================================================== */}
        <div
          ref={sliderRef}
          className="
            flex
            gap-[10px]
            overflow-x-auto
            px-5
            pb-3
            scrollbar-none
            sm:px-6
            lg:px-0
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {SOLUTIONS.map((solution) => (
            <Link
              key={solution.number}
              to={solution.to}
              className="
                solution-card
                group
                relative
                block
                w-[calc(100vw-60px)]
                min-w-[calc(100vw-60px)]
                shrink-0
                sm:w-[360px]
                sm:min-w-[360px]
                lg:w-[calc((100%-30px)/4)]
                lg:min-w-[calc((100%-30px)/4)]
              "
            >
              {/* =================================================
                  IMAGEM
              ================================================== */}
              <div
                className="
                  relative
                  aspect-[1.42/1]
                  overflow-visible
                  rounded-[9px]
                "
              >
                <div className="h-full overflow-hidden rounded-[9px]">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.04]
                    "
                  />
                </div>

                {/* =================================================
                    NÚMERO
                ================================================== */}
                <div
                  className="
                    absolute
                    -left-0
                    -top-[12px]
                    z-10
                    flex
                    h-[37px]
                    w-[49px]
                    items-center
                    justify-center
                    rounded-[8px]
                    bg-[#0755A6]
                    text-[14px]
                    font-medium
                    text-white
                    shadow-[0_4px_10px_rgba(0,50,110,0.12)]
                  "
                >
                  <span
                    className={
                      solution.number === "01"
                        ? "text-white"
                        : "text-[#FFE500]"
                    }
                  >
                    {solution.number}
                  </span>
                </div>
              </div>

              {/* =================================================
                  TÍTULO
              ================================================== */}
              <div
                className="
                  mt-[10px]
                  flex
                  items-center
                  justify-between
                  gap-3
                  px-3
                "
              >
                <span
                  className="
                    text-[13px]
                    font-medium
                    leading-[1.2]
                    tracking-[-0.02em]
                    text-[#171717]
                    sm:text-[14px]
                  "
                >
                  {solution.title}
                </span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="
                    shrink-0
                    text-[#171717]
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}