import {
  FaAward,
  FaClock,
  FaShieldAlt,
  FaUsers,
  FaCheckCircle,
  FaTools,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaAward />,
    title: "15+ Years Experience",
    description:
      "Delivering reliable government and private sector projects with professionalism.",
  },
  {
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "We complete projects within committed timelines without compromising quality.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Trusted & Reliable",
    description:
      "Known for transparency, quality workmanship and long-term client relationships.",
  },
  {
    icon: <FaUsers />,
    title: "Expert Team",
    description:
      "Experienced engineers, consultants and skilled professionals for every project.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Quality Assurance",
    description:
      "Strict quality standards are maintained throughout every stage of execution.",
  },
  {
    icon: <FaTools />,
    title: "Complete Business Solutions",
    description:
      "From construction to taxation, manpower and transportation—we provide everything under one roof.",
  },
];

export default function WhyChooseUs() {
  return (
    <section data-aos="fade-left" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto w-11/12">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-primary font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            We Deliver Excellence in Every Project
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Sarang Multi Services has earned the trust of government departments,
            educational institutions and private organizations by consistently
            delivering high-quality services with honesty, professionalism and
            timely execution.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {reasons.map((item, index) => (

            <div
              key={index}
              className="group bg-gray-50 rounded-3xl p-8 hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:-translate-y-2"
            >

              <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-3xl mb-6 group-hover:bg-white group-hover:text-primary transition">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="leading-7 text-gray-600 group-hover:text-gray-100">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}