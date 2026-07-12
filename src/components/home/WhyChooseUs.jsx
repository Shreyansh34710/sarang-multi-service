import { motion } from "framer-motion";

import {
  FaAward,
  FaClock,
  FaShieldAlt,
  FaUsers,
  FaCheckCircle,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";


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
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* Background */}

      <div className="absolute -left-24 top-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl"></div>

      <div className="max-w-7xl w-11/12 mx-auto relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="uppercase tracking-[4px] text-primary font-semibold">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-5 text-secondary">
            We Deliver Excellence
            <span className="text-primary">
              {" "}In Every Project
            </span>
          </h2>

          <p className="mt-7 text-muted leading-8 text-lg">
            Sarang Multi Services has earned the trust of
            government departments, educational institutions
            and private organizations through consistent quality,
            transparency and timely project execution.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {reasons.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .12 }}
              viewport={{ once: true }}
              className="
              group
              bg-white
              rounded-[30px]
              shadow-xl
              p-8
              border
              border-gray-100
              hover:border-primary
              hover:-translate-y-3
              hover:shadow-2xl
              transition-all
              duration-500
            "
            >

              <div
                className="
                h-16
                w-16
                rounded-2xl
                bg-primary/10
                text-primary
                flex
                items-center
                justify-center
                text-3xl
                group-hover:bg-primary
                group-hover:text-white
                transition-all
                duration-300
              "
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-7 text-secondary">
                {item.title}
              </h3>

              <p className="mt-5 text-muted leading-8">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="
          mt-24
          rounded-[32px]
          bg-gradient-to-r
          from-primary
          to-primary-dark
          p-12
          lg:p-16
          text-center
          text-white
          shadow-2xl
        "
        >

          <h2 className="text-4xl font-bold">
            Ready To Work With Us?
          </h2>

          <p className="mt-6 max-w-3xl mx-auto leading-8 text-white/90">
            Whether you need construction, manpower,
            transportation, GST consultancy or complete
            project execution, our experienced team is
            ready to help.
          </p>

          <Link
            to="/contact"
            className="
            inline-flex
            items-center
            gap-3
            bg-white
            text-primary
            px-8
            py-4
            rounded-xl
            font-semibold
            mt-10
            hover:scale-105
            transition-all
            duration-300
          "
          >
            Get Free Quote

            <FaArrowRight />

          </Link>

        </motion.div>

      </div>

    </section>
  )
};