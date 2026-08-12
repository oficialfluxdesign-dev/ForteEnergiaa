import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import Button from "../../components/Button";
import hero from "../../assets/hero.png";
import Header from "../../components/Header";

const NAV_LINKS = [
  { label: "Início", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Como Funciona", to: "/como-funciona" },
  { label: "Benefícios", to: "/beneficios" },
  { label: "Contato", to: "/contato" },
];

export default function Hero() {
  const heroRef = useRef(null);
  const navRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);
  const backgroundRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      // Estado inicial
      gsap.set(navRef.current, {
        y: -30,
        opacity: 0,
      });

      gsap.set(contentRef.current.children, {
        y: 35,
        opacity: 0,
      });

      gsap.set(statsRef.current, {
        y: 60,
        opacity: 0,
      });

      gsap.set(backgroundRef.current, {
        scale: 1.08,
      });

      // Animações
      tl.to(backgroundRef.current, {
        scale: 1,
        duration: 1.6,
        ease: "power2.out",
      })
        .to(
          navRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
          },
          "-=1.1"
        )
        .to(
          contentRef.current.children,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.35"
        )
        .to(
          statsRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.35"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="">
        <Header />
        
        <section
          ref={heroRef}
          id="inicio"
          className="
            relative
            min-h-[720px]
            overflow-hidden
            rounded-[36px]
            bg-[#1687D9]
            sm:min-h-[780px]
            lg:min-h-[970px]
            lg:m-[10px]
            m-[0px]
            max-sm:min-h-[680px]
            max-sm:rounded-[0px]
          "
        >
          {/* =====================================================
              BACKGROUND
          ====================================================== */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={backgroundRef}
              src={hero}
              alt=""
              className="
                h-full
                w-full
                object-cover
                object-center
                max-sm:object-[center_center]
              "
            />
            {/* Overlay leve */}
            <div className="absolute inset-0 bg-[#1687D9]/10" />
            {/* Gradiente para melhorar leitura do conteúdo */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#006BC0]/10 via-transparent to-[#006BC0]/5" />
          </div>
          {/* =====================================================
              CONTEÚDO PRINCIPAL
          ====================================================== */}
          <div
            ref={contentRef}
            className="
              relative z-20
              mx-auto
              flex min-h-[720px]
              max-w-[1000px]
              flex-col
              items-center
              px-5
              pt-[135px]
              text-center
              sm:min-h-[780px]
              sm:pt-[155px]
              lg:min-h-[870px]
              lg:pt-[245px]
              max-sm:min-h-[680px]
              max-sm:px-4
              max-sm:pt-[125px]
            "
          >
            {/* Título */}
            <h1
              className="
                max-w-[910px]
                text-[38px]
                font-medium
                leading-[1.08]
                text-white
                sm:text-[48px]
                md:text-[56px]
                lg:text-[64px]
                max-sm:max-w-[350px]
                max-sm:text-[34px]
                max-sm:leading-[1.08]
                max-sm:tracking-[-0.035em]
              "
            >
              Transforme sua conta de energia
              <br className="max-sm:hidden" />
              {" "}em economia todos os meses
            </h1>
            {/* Descrição */}
            <p
              className="
                mt-5
                max-w-[500px]
                text-[12px]
                text-white
                sm:mt-6
                sm:text-[13px]
                lg:text-[16px]
                max-sm:mt-5
                max-sm:max-w-[330px]
                max-sm:text-[13px]
                max-sm:leading-[1.5]
              "
            >
              Desenvolvemos projetos fotovoltaicos personalizados com equipamentos
              de alta qualidade, instalação profissional e acompanhamento completo
              para você economizar com segurança.
            </p>
            {/* Botões */}
            <div
              className="
                mt-6
                flex
                flex-wrap
                items-center
                justify-center
                gap-2
                sm:mt-7
                sm:gap-3
                max-sm:mt-6
                max-sm:w-full
                max-sm:flex-col
                max-sm:gap-1
              "
            >
              <Button
                to="/contato"
                className="
                  max-sm:w-auto
                  max-sm:text-[13px]
                "
              >
                Solicitar orçamento gratuito
              </Button>
              <Link
                to="/como-funciona"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  px-3
                  py-2.5
                  text-[16px]
                  font-medium
                  text-white
                  transition-opacity
                  hover:opacity-70
                  max-sm:text-[14px]
                "
              >
                Ver como funciona
                <ArrowUpRight
                  size={20}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </div>
          </div>
          {/* =====================================================
              ESTATÍSTICAS
          ====================================================== */}
          <div
            ref={statsRef}
            className="
              absolute
              bottom-0
              left-1/2
              z-30
              w-[300px]
              -translate-x-1/2
              sm:w-[420px]
              lg:w-[590px]
            "
          >
            <div className="relative">
              {/* Curva côncava esquerda */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -bottom-[1px]
                  -left-[26px]
                  h-[26px]
                  w-[66px]
                  bg-white
                  max-sm:-left-[25px]
                  max-sm:h-[27px]
                  max-sm:w-[50px]
                "
                style={{
                  WebkitMaskImage:
                    "radial-gradient(circle at 0 0, transparent 26px, black 26px)",
                  maskImage:
                    "radial-gradient(circle at 0 0, transparent 26px, black 26px)",
                }}
              />
              {/* Curva côncava direita */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -bottom-[1px]
                  -right-[26px]
                  h-[26px]
                  w-[66px]
                  bg-white
                  max-sm:-right-[25px]
                  max-sm:h-[27px]
                  max-sm:w-[50px]
                "
                style={{
                  WebkitMaskImage:
                    "radial-gradient(circle at 100% 0, transparent 26px, black 26px)",
                  maskImage:
                    "radial-gradient(circle at 100% 0, transparent 26px, black 26px)",
                }}
              />
              <div
                className="
                  grid
                  grid-cols-2
                  overflow-hidden
                  rounded-t-[26px]
                  rounded-b-[26px]
                  bg-white
                  px-5
                  py-4
                  sm:px-7
                  sm:py-5
                  max-sm:rounded-t-[22px]
                  max-sm:rounded-b-[22px]
                  max-sm:px-2
                  max-sm:py-4
                "
              >
                {/* Estatística 1 */}
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    px-3
                    text-center
                  "
                >
                  <h1
                    className="
                      text-[50px]
                      font-medium
                      tracking-[-0.03em]
                      text-[#171717]
                      sm:text-[40px]
                      max-sm:text-[25px]
                      max-sm:leading-none
                      max-sm:whitespace-nowrap
                    "
                  >
                    +R$ 652 mil
                  </h1>
                  <span
                    className="
                      text-[12px]
                      text-[#252525]
                      sm:text-[16px]
                      max-sm:mt-1
                      max-sm:text-[10px]
                      max-sm:whitespace-nowrap
                    "
                  >
                    economizados por mês
                  </span>
                </div>
                {/* Estatística 2 */}
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    px-3
                    text-center
                  "
                >
                  <strong
                    className="
                      text-[50px]
                      font-medium
                      tracking-[-0.03em]
                      text-[#171717]
                      sm:text-[40px]
                      max-sm:text-[25px]
                      max-sm:leading-none
                      max-sm:whitespace-nowrap
                    "
                  >
                    +20 anos
                  </strong>
                  <span
                    className="
                      text-[12px]
                      text-[#252525]
                      sm:text-[16px]
                      max-sm:mt-1
                      max-sm:text-[10px]
                      max-sm:whitespace-nowrap
                    "
                  >
                    de experiência
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}