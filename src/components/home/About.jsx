import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Counter from "../common/Counter";


import {
  FaCheckCircle,
  FaHardHat,
  FaFileInvoiceDollar,
  FaUsers,
  FaArrowRight,
  FaTruck,
} from "react-icons/fa";

export default function About() {
  const features = [
    "Government Registered Contractor",
    "15+ Years of Industry Experience",
    "Professional Technical Team",
    "Transparent Project Execution",
    "Affordable & Reliable Services",
    "Serving Clients Across India",
  ];

  const services = [
    {
      icon: <FaHardHat />,
      title: "Construction",
      desc: "Civil construction, renovation and infrastructure development.",
    },
    {
      icon: <FaTruck />,
      title: "Transportation",
      desc: "Reliable transportation and vehicle hiring services.",
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: "GST Consultancy",
      desc: "GST registration, filing and taxation consultancy.",
    },
    {
      icon: <FaUsers />,
      title: "Manpower",
      desc: "Professional manpower supply for every business.",
    },
  ];

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background */}

      <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"></div>

      <div className="max-w-7xl w-11/12 mx-auto">

        {/* Top Section */}

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[32px] shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400"
                alt="Sarang Multi Services"
                className="w-full h-[600px] object-cover hover:scale-105 transition duration-700"
              />

            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: .3 }}
              viewport={{ once: true }}
              className="
              absolute
              -bottom-8
              -right-6
              bg-white/90
              backdrop-blur-xl
              rounded-3xl
              shadow-2xl
              px-10
              py-8
              "
            >

              <h2 className="text-5xl font-bold text-primary">
  <Counter end={15} suffix="+" />
</h2>

              <p className="mt-2 text-gray-600">
                Years Of Excellence
              </p>

            </motion.div>

          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
            <span className="uppercase tracking-[5px] font-semibold text-primary">
              About Us
            </span>

            <h2 className="text-5xl font-extrabold leading-tight mt-5 text-secondary">
              Delivering
              <span className="text-primary"> Quality </span>
              Business Solutions
              Across India
            </h2>

            <p className="mt-8 text-gray-600 leading-9 text-lg">
              Sarang Multi Services is a trusted government contractor
              delivering construction, transportation, manpower supply,
              engineering consultancy, office supplies, GST consultancy
              and project execution services across India.
            </p>

            <div className="grid md:grid-cols-2 gap-5 mt-10">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * .1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-primary text-xl" />

                  <span className="text-gray-700">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/about"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl shadow-xl flex items-center gap-3 transition"
              >
                Learn More

                <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="border-2 border-primary text-primary px-8 py-4 rounded-xl hover:bg-primary hover:text-white transition"
              >
                Contact Us
              </Link>

            </div>
                      </motion.div>

        </div>

        {/* =========================
            Statistics
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-28"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-5xl font-bold text-primary">
  <Counter end={15} suffix="+" />
</h3>
            <p className="mt-3 text-gray-600">
              Years Experience
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-5xl font-bold text-primary">
              <Counter end={250} suffix="+" />
            </h3>
            <p className="mt-3 text-gray-600">
              Projects Completed
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-5xl font-bold text-primary">
              <Counter end={500} suffix="+" />
            </h3>
            <p className="mt-3 text-gray-600">
              Happy Clients
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-5xl font-bold text-primary">
              <Counter end={24} suffix="/7" />
            </h3>
            <p className="mt-3 text-gray-600">
              Customer Support
            </p>
          </div>
        </motion.div>

        {/* =========================
            Core Services
        ========================== */}

        <div className="mt-28">

          <div className="text-center max-w-3xl mx-auto">

            <span className="uppercase tracking-[5px] text-primary font-semibold">
              Our Expertise
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-5 text-secondary">
              Complete Business Solutions
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              We provide comprehensive business solutions for government
              departments, educational institutions, industries and
              private organizations with professionalism and quality.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {services.map((service, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="
                  group
                  bg-white
                  rounded-3xl
                  shadow-xl
                  hover:shadow-2xl
                  hover:-translate-y-3
                  transition-all
                  duration-500
                  p-8
                "
              >

                <div
                  className="
                    h-16
                    w-16
                    rounded-2xl
                    bg-primary/10
                    flex
                    items-center
                    justify-center
                    text-3xl
                    text-primary
                    group-hover:bg-primary
                    group-hover:text-white
                    transition-all
                    duration-300
                  "
                >
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-secondary mt-6">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {service.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>
                {/* =========================
            Bottom CTA
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mt-28
            rounded-[36px]
            overflow-hidden
            bg-gradient-to-r
            from-primary
            to-primary-dark
            text-white
            p-12
            lg:p-16
            relative
          "
        >
          {/* Background Decoration */}

          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>

          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            <div>

              <span className="uppercase tracking-[4px] text-white/80 font-semibold">
                Let's Work Together
              </span>

              <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
                Ready To Start Your Next Project?
              </h2>

              <p className="mt-6 text-white/90 leading-8 max-w-2xl">
                Whether you need construction, transportation,
                manpower supply, GST consultancy or complete
                project execution, our experienced team is
                ready to deliver reliable and high-quality
                solutions tailored to your requirements.
              </p>

            </div>

            <div className="flex flex-wrap gap-5">

              <Link
                to="/contact"
                className="
                  bg-white
                  text-primary
                  px-8
                  py-4
                  rounded-xl
                  font-semibold
                  hover:scale-105
                  transition-all
                  duration-300
                  shadow-xl
                "
              >
                Request a Quote
              </Link>

              <Link
                to="/services"
                className="
                  border-2
                  border-white
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  hover:bg-white
                  hover:text-primary
                  transition-all
                  duration-300
                "
              >
                View Services
              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}