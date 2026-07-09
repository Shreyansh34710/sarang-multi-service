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
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-11/12 max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shadow-lg">
            SMS
          </div>

          <div>
            <h1 className="font-bold text-lg text-gray-800">
              Sarang Multi Services
            </h1>

            <p className="text-xs text-gray-500">
              Trusted Government Contractor
            </p>
          </div>
        </NavLink>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative font-medium transition duration-300 ${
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
                    className={`absolute left-0 -bottom-1 h-0.5 bg-primary transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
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
            rel="noreferrer"
            className="flex items-center gap-2 border border-green-500 text-green-600 px-4 py-2 rounded-full hover:bg-green-500 hover:text-white transition"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

          <NavLink
            to="/contact"
            className="bg-primary text-white px-5 py-2 rounded-full hover:scale-105 transition"
          >
            Get Quote
          </NavLink>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-3xl text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-[450px]" : "max-h-0"
        }`}
      >
        <div className="bg-white shadow-lg">
          <div className="w-11/12 mx-auto py-6 flex flex-col gap-4">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-2 text-lg ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-white text-center py-3 rounded-xl mt-4"
            >
              WhatsApp
            </a>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-primary text-white text-center py-3 rounded-xl"
            >
              Get Quote
            </NavLink>
          </div>
        </div>
      </div>
    </header>
);
}