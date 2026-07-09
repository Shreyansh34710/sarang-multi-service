import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink =
    "hover:text-orange-600 transition font-medium";

  const activeLink =
    "text-orange-600 font-semibold";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}

          <Link to="/" className="flex items-center gap-3">

            <div className="bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl">
              S
            </div>

            <div>

              <h2 className="text-xl font-bold text-stone-800">
                Sarang Multi Services
              </h2>

              <p className="text-sm text-gray-500">
                Government Contractor
              </p>

            </div>

          </Link>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-8">

            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? activeLink : navLink
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? activeLink : navLink
              }
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              className={({ isActive }) =>
                isActive ? activeLink : navLink
              }
            >
              Services
            </NavLink>

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                isActive ? activeLink : navLink
              }
            >
              Gallery
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? activeLink : navLink
              }
            >
              Contact
            </NavLink>

          </nav>

          {/* Right Side */}

          <div className="hidden lg:flex items-center gap-4">

            <a
              href="tel:+918868803808"
              className="flex items-center gap-2 bg-stone-100 px-4 py-3 rounded-xl hover:bg-orange-100 transition"
            >
              <FaPhoneAlt className="text-orange-600" />
              <span className="font-medium">
                Call Now
              </span>
            </a>

            <a
              href="https://wa.me/918868803808"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition"
            >
              <FaWhatsapp />
              WhatsApp
            </a>

          </div>

          {/* Mobile Button */}

          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="lg:hidden bg-white shadow-lg">

          <div className="flex flex-col p-6 gap-5">

            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </NavLink>

            <NavLink
              to="/gallery"
              onClick={() => setMenuOpen(false)}
            >
              Gallery
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>

            <a
              href="tel:+918868803808"
              className="bg-orange-600 text-white rounded-xl py-3 text-center"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/918868803808"
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 text-white rounded-xl py-3 text-center"
            >
              WhatsApp
            </a>

          </div>

        </div>

      )}

    </header>
  );
}