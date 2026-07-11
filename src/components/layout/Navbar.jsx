import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      data-aos="fade-down"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-xl border-b border-gray-200 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl w-11/12 mx-auto flex items-center justify-between">

        {/* Logo */}

        <NavLink
          to="/"
          className="flex items-center gap-4"
        >
          <div
            className="
              h-14
              w-14
              rounded-2xl
              bg-gradient-to-br
              from-primary
              to-primary-dark
              text-white
              flex
              items-center
              justify-center
              font-extrabold
              text-xl
              shadow-xl
              hover:rotate-6
              transition-all
              duration-300
            "
          >
            SMS
          </div>

          <div>
            <h1 className="text-xl font-bold text-secondary">
              Sarang Multi Services
            </h1>

            <p className="text-sm text-gray-500 tracking-wide">
              Trusted Government Contractor
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}

        <nav className="hidden lg:flex items-center gap-8">

          {navLinks.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-gray-700 hover:text-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-primary transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>

          ))}

        </nav>

        {/* Desktop Buttons */}

        <div className="hidden lg:flex items-center gap-4">

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-full
              border
              border-green-500
              text-green-600
              hover:bg-green-500
              hover:text-white
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <FaWhatsapp />
            WhatsApp
          </a>

          <NavLink
            to="/contact"
            className="
              bg-gradient-to-r
              from-primary
              to-primary-dark
              text-white
              px-6
              py-3
              rounded-full
              shadow-lg
              hover:shadow-2xl
              hover:scale-105
              transition-all
              duration-300
            "
          >
            Get Quote
          </NavLink>

        </div>

        {/* Mobile Button */}

        <button
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            lg:hidden
            text-3xl
            text-primary
            transition-all
            duration-300
            hover:rotate-90
          "
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen
            ? "max-h-[500px]"
            : "max-h-0"
        }`}
      >
        <div className="bg-white rounded-b-3xl shadow-2xl">

          <div className="w-11/12 mx-auto py-6 flex flex-col gap-2">

            {navLinks.map((item) => (

              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3 px-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {item.name}
              </NavLink>

            ))}

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-4
                bg-green-500
                hover:bg-green-600
                text-white
                py-3
                rounded-xl
                text-center
                transition-all
              "
            >
              WhatsApp
            </a>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="
                mt-3
                bg-primary
                hover:bg-primary-dark
                text-white
                py-3
                rounded-xl
                text-center
                transition-all
              "
            >
              Get Quote
            </NavLink>

          </div>

        </div>

      </div>

    </header>
  );
}