import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaUsers,
  FaClipboardCheck,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";
import Counter from "../common/Counter";

export default function Hero() {
  const stats = [
    {
      number: "Exposure Visits",
      title: "  For Five Days/Three Days/One Day",
      icon: <FaAward className="text-primary text-2xl" />,
    },
    {
      number: "Construction And Repairing",
      title: "Of Buildings/Walls",
      icon: <FaBuilding className="text-primary text-2xl" />,
    },
    {
      number: "Tax Filling",
      title: "ITR ,GST etc",
      icon: <FaUsers className="text-primary text-2xl" />,
    },
    {
      number: "Supply Of Office Equipments",
      title: "Furniture And Stationary",
      icon: <FaClipboardCheck className="text-primary text-2xl" />,
    },
    {
      number: "Man Power Supply",
      title: "Supply Of Resource Person/Workers",
      icon: <FaBuilding className="text-primary text-2xl" />,
    }, {
      number: "Food Material Supply",
      title: "Trading and distribution Of Food Items",
      icon: <FaClipboardCheck className="text-primary text-2xl" />,
    },
  ];

  return (
    <section data-aos="fade-up" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">

      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-96 h-96 rounded-full bg-blue-500 blur-3xl top-10 -left-20"></div>
        <div className="absolute w-80 h-80 rounded-full bg-primary blur-3xl bottom-10 right-10"></div>
      </div>

      <div className="relative z-10 w-11/12 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>

          <span className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-6">
            Trusted Government Contractor Since 2010
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
            Reliable Business
            <span className="block text-primary">
              Solutions
            </span>
            For Government &
            Private Organizations
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-8 max-w-xl">
            Sarang Multi Services provides construction,
            transportation, manpower supply, GST &
            Income Tax consultancy, office supplies,
            educational tours, and complete project
            execution across India.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <Link
              to="/contact"
              className="bg-primary text-white px-8 py-4 rounded-xl flex items-center gap-3 hover:scale-105 transition duration-300 shadow-xl"
            >
              Get Free Quote
              <FaArrowRight />
            </Link>

            <Link
              to="/services"
              className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
            >
              Explore Services
            </Link>

          </div>

        </div>

        {/* Right */}
        <div>

          <div className="grid grid-cols-2 gap-6">

            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl  p-4 shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <div className="mb-2">
                  {item.icon}
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  {item.number}
                </h2>

                <p className="text-gray-600 mt-2">
                  {item.title}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}