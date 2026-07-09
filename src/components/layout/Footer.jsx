import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-aos="fade-up" className="bg-slate-950 text-gray-300">

      {/* CTA */}
      <div className="max-w-7xl w-11/12 mx-auto">
        <div className="bg-blue-600 rounded-3xl p-10 md:p-14 flex flex-col lg:flex-row justify-between items-center gap-8 -translate-y-16 shadow-2xl">

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Start Your Project?
            </h2>

            <p className="text-blue-100 mt-3">
              Contact Sarang Multi Services today for reliable and professional business solutions.
            </p>
          </div>

          <Link
            to="/contact"
            className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Free Quote
          </Link>

        </div>
      </div>

      <div className="max-w-7xl w-11/12 mx-auto pb-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>

            <h3 className="text-2xl font-bold text-white mb-6">
              Sarang Multi Services
            </h3>

            <p className="leading-7">
              We provide professional construction,
              transportation, manpower supply,
              taxation, GeM procurement,
              educational tours and complete business
              solutions across India.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-500 flex items-center justify-center transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Services", "/services"],
                ["Gallery", "/gallery"],
                ["Contact", "/contact"],
              ].map(([name, path]) => (

                <li key={name}>

                  <Link
                    to={path}
                    className="flex items-center gap-2 hover:text-blue-400 transition"
                  >
                    <FaArrowRight className="text-sm" />
                    {name}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Our Services
            </h3>

            <ul className="space-y-4">

              <li>Construction</li>
              <li>Educational Tours</li>
              <li>Vehicle Hiring</li>
              <li>GST Consultancy</li>
              <li>GeM Procurement</li>
              <li>Manpower Supply</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">
                <FaPhoneAlt className="text-blue-400 mt-1" />
                <span>+91 XXXXXXXXXX</span>
              </div>

              <div className="flex gap-4">
                <FaWhatsapp className="text-green-500 mt-1" />
                <span>+91 XXXXXXXXXX</span>
              </div>

              <div className="flex gap-4">
                <FaEnvelope className="text-blue-400 mt-1" />
                <span>info@sarangmultiservices.com</span>
              </div>

              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-red-500 mt-1" />
                <span>
                  Your Office Address,
                  City, State, India
                </span>
              </div>

            </div>

          </div>

        </div>

        <hr className="border-slate-800 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p>
            © {year} Sarang Multi Services. All Rights Reserved.
          </p>

          <p className="text-gray-500">
            Designed & Developed by Sarang Multi Services
          </p>

        </div>

      </div>

    </footer>
  );
}