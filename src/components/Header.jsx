import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Button from "./Button";
import Logo from "../assets/logo.png";

const links = [
  {
    label: "Início",
    to: "/",
  },
  {
    label: "Sobre",
    to: "/sobre",
  },
  {
    label: "Como funciona",
    to: "/como-funciona",
  },
  {
    label: "Benefícios",
    to: "/beneficios",
  },
  {
    label: "Contato",
    to: "/contato",
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute left-0 top-0 z-50 w-full px-4 pt-[20px] sm:px-6 sm:pt-[20px]">
      <div className="mx-auto max-w-[1230px]">

        {/* HEADER DESKTOP */}
        <nav
          className="
            flex
            items-center
            justify-between
            rounded-full
            bg-[#0755A6]
            p-2
            max-md:px-4
          "
        >
          {/* LOGO */}
          <a href="/">
            <img
              src={Logo}
              alt=""
              className="
                ml-8
                max-md:ml-2
                max-md:h-auto
                max-md:w-[120px]
              "
            />
          </a>

          {/* LINKS DESKTOP */}
          <div className="hidden items-center gap-6 md:flex">
            {links.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className={`
                  text-[16px]
                  transition-colors
                  duration-200
                  ${
                    index === 0
                      ? "text-[#FFE500]"
                      : "text-white hover:text-[#FFE500] "
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA DESKTOP */}
          <Button
            to="/contato"
            className="
              max-sm:w-auto
              max-sm:text-[13px]

              max-md:hidden
            "
          >
            Solicitar orçamento gratuito
          </Button>

          {/* MENU MOBILE */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="
              hidden
              items-center
              justify-center
              rounded-full
              bg-white/10
              text-white
              transition-colors
              hover:bg-white/20

              -mr-2
              max-md:flex
              max-md:h-[42px]
              max-md:w-[42px]
            "
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {/* MENU MOBILE */}
        <div
          className={`
            overflow-hidden
            transition-all
            duration-300

            md:hidden

            ${
              menuOpen
                ? "mt-2 max-h-[400px] opacity-100"
                : "pointer-events-none max-h-0 opacity-0"
            }
          `}
        >
          <div
            className="
              rounded-[22px]
              bg-[#0755A6]
              p-3
            "
          >
            {/* LINKS */}
            <div className="flex flex-col">
              {links.map((link, index) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`
                    rounded-[14px]
                    px-4
                    py-3.5
                    text-[14px]
                    transition-colors
                    ${
                      index === 0
                        ? "bg-white/10 text-[#FFE500]"
                        : "text-white hover:bg-white/10"
                    }
                  `}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA MOBILE */}
            <Button
              to="/contato"
              onClick={() => setMenuOpen(false)}
              className="
                mt-2
              "
            >
              Solicitar orçamento gratuito
            </Button>
          </div>
        </div>

      </div>
    </header>
  );
}