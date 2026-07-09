import {
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaAward,
  FaTools,
  FaHandshake,
} from "react-icons/fa";

const features = [
  {
    icon: FaShieldAlt,
    title: "Government Approved",
    description:
      "Experienced in Government contracts, GeM procurement, tender participation, and institutional projects.",
  },
  {
    icon: FaClock,
    title: "On-Time Delivery",
    description:
      "Every project is completed within the committed timeline without compromising quality.",
  },
  {
    icon: FaUsers,
    title: "Professional Team",
    description:
      "Qualified engineers, consultants, accountants, tour coordinators, and experienced field staff.",
  },
  {
    icon: FaAward,
    title: "Quality Assurance",
    description:
      "High-quality materials, transparent processes, and professional execution standards.",
  },
  {
    icon: FaTools,
    title: "Complete Business Solutions",
    description:
      "Construction, transportation, educational tours, GST services, manpower, office supplies and much more.",
  },
  {
    icon: FaHandshake,
    title: "Trusted Partnership",
    description:
      "We focus on long-term client relationships built on trust, transparency, and consistent service.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-orange-600 uppercase tracking-widest font-semibold">
            Why Choose Us
          </span>

          <h2 className="text-5xl font-bold mt-4 text-stone-800">
            Trusted Business Partner Across India
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Sarang Multi Services provides complete business solutions for
            Government Departments, Educational Institutions, Corporate
            Organizations, Industries, Hospitals, and Private Clients with
            professionalism, transparency, and quality.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 p-8 hover:-translate-y-3"
              >
                <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-600 transition">

                  <Icon className="text-4xl text-orange-600 group-hover:text-white transition" />

                </div>

                <h3 className="text-2xl font-bold mt-8 text-stone-800">

                  {item.title}

                </h3>

                <p className="text-gray-600 mt-5 leading-8">

                  {item.description}

                </p>
              </div>
            );
          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-20 bg-orange-600 rounded-3xl p-10 lg:p-16 text-white">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <h2 className="text-4xl font-bold">
                Building Long-Term Business Relationships
              </h2>

              <p className="mt-6 leading-8 text-orange-100">
                We believe that successful projects are built on trust,
                transparency, and consistent quality. Our team works closely
                with every client to deliver reliable and cost-effective
                solutions tailored to their requirements.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="text-center bg-white/10 rounded-2xl p-6">

                <h3 className="text-5xl font-bold">15+</h3>

                <p className="mt-3">Years Experience</p>

              </div>

              <div className="text-center bg-white/10 rounded-2xl p-6">

                <h3 className="text-5xl font-bold">250+</h3>

                <p className="mt-3">Projects</p>

              </div>

              <div className="text-center bg-white/10 rounded-2xl p-6">

                <h3 className="text-5xl font-bold">500+</h3>

                <p className="mt-3">Clients</p>

              </div>

              <div className="text-center bg-white/10 rounded-2xl p-6">

                <h3 className="text-5xl font-bold">24×7</h3>

                <p className="mt-3">Support</p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}