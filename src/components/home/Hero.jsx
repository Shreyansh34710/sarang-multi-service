import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaBus,
  FaClipboardCheck,
  FaFileInvoiceDollar,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}

          <div>

            <span className="inline-block bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
              Trusted Government Contractor Since 2010
            </span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mt-8 leading-tight">

              Reliable Business Solutions
              <span className="text-orange-500 block">
                For Government &
              </span>

              Private Organizations

            </h1>

            <p className="text-gray-300 text-xl mt-8 leading-9 max-w-2xl">

              Sarang Multi Services is a trusted organization providing
              construction, educational tours, GeM procurement,
              GST & Income Tax services, transportation,
              manpower supply, office supplies,
              electronics, and project execution
              across India.

            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/services"
                className="bg-orange-600 hover:bg-orange-700 transition px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-3"
              >
                Explore Services

                <FaArrowRight />

              </Link>

              <Link
                to="/contact"
                className="border-2 border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-xl text-white font-semibold"
              >
                Contact Us
              </Link>

            </div>

            {/* Features */}

            <div className="grid grid-cols-2 gap-5 mt-14">

              <div className="flex items-center gap-3 text-white">

                <FaBuilding className="text-orange-500 text-3xl" />

                <div>

                  <h3 className="font-semibold">
                    Government Projects
                  </h3>

                  <p className="text-sm text-gray-300">
                    Construction & AMC
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3 text-white">

                <FaBus className="text-orange-500 text-3xl" />

                <div>

                  <h3 className="font-semibold">
                    Educational Tours
                  </h3>

                  <p className="text-sm text-gray-300">
                    Schools & Colleges
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3 text-white">

                <FaClipboardCheck className="text-orange-500 text-3xl" />

                <div>

                  <h3 className="font-semibold">
                    GeM Procurement
                  </h3>

                  <p className="text-sm text-gray-300">
                    Government Tender Support
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3 text-white">

                <FaFileInvoiceDollar className="text-orange-500 text-3xl" />

                <div>

                  <h3 className="font-semibold">
                    GST & ITR
                  </h3>

                  <p className="text-sm text-gray-300">
                    Professional Consultancy
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CARD */}

          <div className="hidden lg:block">

            <div className="bg-white rounded-3xl shadow-2xl p-10">

              <h2 className="text-3xl font-bold text-stone-800">

                Sarang Multi Services

              </h2>

              <p className="text-gray-600 mt-5 leading-8">

                We provide complete business solutions for
                Government Departments,
                Schools,
                Colleges,
                Corporate Organizations,
                Hospitals,
                Industries,
                and Private Clients.

              </p>

              <div className="grid grid-cols-2 gap-6 mt-10">

                <div className="bg-orange-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-orange-600">
                    15+
                  </h3>

                  <p className="mt-2">
                    Years Experience
                  </p>

                </div>

                <div className="bg-orange-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-orange-600">
                    250+
                  </h3>

                  <p className="mt-2">
                    Projects
                  </p>

                </div>

                <div className="bg-orange-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-orange-600">
                    500+
                  </h3>

                  <p className="mt-2">
                    Happy Clients
                  </p>

                </div>

                <div className="bg-orange-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-orange-600">
                    24×7
                  </h3>

                  <p className="mt-2">
                    Customer Support
                  </p>

                </div>

              </div>

              <Link
                to="/about"
                className="block mt-10 text-center bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-semibold transition"
              >
                Learn More About Us
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
