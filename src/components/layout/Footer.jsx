import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import SMSLogo from "../../assets/logo/SMSLogo.png";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden">

      {/* Background */}

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl w-11/12 mx-auto">

        {/* Top */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-20">

          {/* Company */}

          <div>

            <div className="flex items-center gap-3 mb-6">

              <div className="h-16 w-16 rounded-full bg-white p-2 flex items-center justify-center shadow-lg">
                <img
                  src={SMSLogo}
                  alt="Sarang Multi Services"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <div>

                <h2 className="text-2xl font-bold">
                  Sarang
                </h2>

                <p className="text-gray-400">
                  Multi Services
                </p>

              </div>

            </div>

            <p className="text-gray-400 leading-8">
              Trusted Government Contractor providing construction,
              transportation, manpower, consultancy and business
              solutions across India.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <Link to="/" className="hover:text-primary transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-primary transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-primary transition">
                  Services
                </Link>
              </li>

              <li>
                <Link to="/gallery" className="hover:text-primary transition">
                  Gallery
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Our Services
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Construction</li>

              <li>Transportation</li>

              <li>GST Consultancy</li>

              <li>Manpower Supply</li>

              <li>Educational Tours</li>

              <li>Office Supplies</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">

                <FaPhoneAlt className="text-primary mt-1" />

                <span className="text-gray-400">
                  +91 8868803808
                </span>

              </div>

              <div className="flex gap-4">

                <FaEnvelope className="text-primary mt-1" />

                <span className="text-gray-400">
                  mjsgroup11@gmail.com
                </span>

              </div>

              <div className="flex gap-4">

                <FaWhatsapp className="text-green-500 mt-1" />

                <span className="text-gray-400">
                  +91 8868803808
                </span>

              </div>

              <div className="flex gap-4">

                <FaMapMarkerAlt className="text-primary mt-1" />

                <span className="text-gray-400">
                  HC 339 GANGANAGAR MEERUT
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-400 text-center">
            © {year} Sarang Multi Services. All Rights Reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
              h-12
              w-12
              rounded-full
              bg-primary
              hover:bg-primary-dark
              flex
              items-center
              justify-center
              transition
            "
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}