import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white mt-20">

      <div className="container mx-auto px-6 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Company */}

          <div>

            <h2 className="text-2xl font-bold mb-4">
              Sarang Multi Services
            </h2>

            <p className="text-gray-300 leading-8">
              Providing reliable business solutions,
              educational tours,
              construction,
              transportation,
              GeM procurement,
              GST services,
              office supplies,
              manpower,
              and government contracting support.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/gallery">Gallery</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex gap-3">
                <FaPhoneAlt />
                <span>+91 8868803808</span>
              </div>

              <div className="flex gap-3">
                <FaEnvelope />
                <span>info@sarangmultiservices.com</span>
              </div>

              <div className="flex gap-3">
                <FaMapMarkerAlt />
                <span>
                  Meerut,
                  Uttar Pradesh,
                  India
                </span>
              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-stone-700 mt-10 pt-6 text-center text-gray-400">

          © 2026 Sarang Multi Services. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}