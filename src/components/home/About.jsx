import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaHardHat,
  FaTruckMoving,
  FaFileInvoiceDollar,
  FaUsers,
} from "react-icons/fa";

export default function About() {
  const features = [
    "Government Registered Contractor",
    "Experienced Professional Team",
    "Transparent & Timely Project Delivery",
    "Affordable & Reliable Services",
    "Serving Clients Across India",
  ];

  const services = [
    {
      icon: <FaHardHat />,
      title: "Construction",
      desc: "Civil construction, maintenance and infrastructure development.",
    },
    {
      icon: <FaTruckMoving />,
      title: "Transportation",
      desc: "Vehicle hiring, logistics and transportation services.",
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: "Tax Consultancy",
      desc: "GST, Income Tax and financial compliance services.",
    },
    {
      icon: <FaUsers />,
      title: "Manpower Supply",
      desc: "Skilled and unskilled manpower for government & private projects.",
    },
  ];

  return (
    <section data-aos="fade-right" className="py-24 bg-gray-50">
      <div className="w-11/12 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="relative">

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200"
              alt="Construction"
              className="w-full h-[550px] object-cover"
            />
          </div>

          <div className="absolute -bottom-8 -right-8 bg-primary text-white p-8 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold">15+</h2>
            <p className="text-sm mt-2">
              Years of Trusted Service
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div>

          <span className="text-primary font-semibold uppercase tracking-widest">
            About Us
          </span>

          <h2 className="text-5xl font-bold mt-4 text-gray-900 leading-tight">
            Building Trust Through Quality &
            Professional Services
          </h2>

          <p className="text-gray-600 mt-8 leading-8">
            Sarang Multi Services is a trusted government contractor
            providing comprehensive solutions in construction,
            transportation, manpower supply, educational tours,
            office supplies, GST consultancy and project execution.
            Our focus is on delivering quality work with complete
            transparency and customer satisfaction.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {features.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <FaCheckCircle className="text-primary text-xl" />

                <span className="text-gray-700">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="inline-block mt-10 bg-primary text-white px-8 py-4 rounded-xl hover:scale-105 transition"
          >
            Learn More
          </Link>

        </div>

      </div>

      {/* Service Highlights */}
      <div className="w-11/12 max-w-7xl mx-auto mt-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-3 transition duration-300"
            >
              <div className="text-primary text-4xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                {service.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}