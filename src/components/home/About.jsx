import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaBullseye,
  FaHandshake,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
              alt="Construction"
              className="rounded-3xl shadow-2xl h-[650px] w-full object-cover"
            />

            {/* Experience Card */}

            <div className="absolute bottom-8 left-8 bg-orange-600 text-white p-6 rounded-2xl shadow-2xl">

              <h2 className="text-5xl font-bold">

                15+

              </h2>

              <p className="mt-2 text-lg">

                Years Experience

              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="text-orange-600 font-semibold uppercase tracking-widest">

              About Our Company

            </span>

            <h2 className="text-5xl font-bold mt-5 text-stone-800 leading-tight">

              Delivering Reliable Business Solutions Since 2010

            </h2>

            <p className="text-gray-600 mt-8 leading-9 text-lg">

              Sarang Multi Services is a trusted multi-service company
              headquartered in Meerut, Uttar Pradesh.

              We provide complete solutions for Government Departments,
              Schools, Colleges, Corporate Organizations, Industries,
              Hospitals, and Individual Clients.

            </p>

            <p className="text-gray-600 mt-6 leading-9 text-lg">

              Our expertise includes construction,
              educational tours,
              GeM procurement,
              GST consultancy,
              transportation,
              office supplies,
              manpower supply,
              electronics,
              and project execution.

            </p>

            {/* Cards */}

            <div className="grid md:grid-cols-2 gap-6 mt-12">

              <div className="bg-stone-100 rounded-2xl p-6">

                <FaBuilding className="text-4xl text-orange-600 mb-4" />

                <h3 className="text-xl font-bold">

                  Government Projects

                </h3>

                <p className="text-gray-600 mt-3">

                  Trusted execution of public sector projects.

                </p>

              </div>

              <div className="bg-stone-100 rounded-2xl p-6">

                <FaBullseye className="text-4xl text-orange-600 mb-4" />

                <h3 className="text-xl font-bold">

                  Mission

                </h3>

                <p className="text-gray-600 mt-3">

                  Deliver quality services with transparency and honesty.

                </p>

              </div>

              <div className="bg-stone-100 rounded-2xl p-6">

                <FaHandshake className="text-4xl text-orange-600 mb-4" />

                <h3 className="text-xl font-bold">

                  Client Satisfaction

                </h3>

                <p className="text-gray-600 mt-3">

                  Building long-term relationships through trust.

                </p>

              </div>

              <div className="bg-stone-100 rounded-2xl p-6">

                <FaAward className="text-4xl text-orange-600 mb-4" />

                <h3 className="text-xl font-bold">

                  Quality Assurance

                </h3>

                <p className="text-gray-600 mt-3">

                  Professional execution with experienced teams.

                </p>

              </div>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-3 gap-8 mt-14">

              <div>

                <h3 className="text-4xl font-bold text-orange-600">

                  250+

                </h3>

                <p className="mt-2">

                  Projects

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-bold text-orange-600">

                  500+

                </h3>

                <p className="mt-2">

                  Happy Clients

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-bold text-orange-600">

                  24×7

                </h3>

                <p className="mt-2">

                  Support

                </p>

              </div>

            </div>

            {/* Button */}

            <Link
              to="/about"
              className="inline-flex items-center gap-3 mt-12 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Read More

              <FaArrowRight />

            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}