import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Counter from "../components/common/Counter";

import {
  FaBuilding,
  FaBullseye,
  FaEye,
  FaHandshake,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

export default function About() {

  const values = [
    {
      icon: <FaHandshake />,
      title: "Integrity",
      desc: "We believe in transparency, honesty and long-term relationships with every client.",
    },
    {
      icon: <FaAward />,
      title: "Quality",
      desc: "Every project is delivered with strict quality standards and professional execution.",
    },
    {
      icon: <FaBuilding />,
      title: "Commitment",
      desc: "We complete every project on time while maintaining the highest quality.",
    },
  ];

  return (
    <>

      {/* ===========================
          Hero Banner
      =========================== */}

      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800"
          alt="About Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/75"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="relative z-10 text-center w-11/12 max-w-4xl"
        >

          <span className="uppercase tracking-[5px] text-primary font-semibold">
            About Sarang Multi Services
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white mt-6">
            Building Trust
            <span className="text-primary">
              {" "}Through Quality
            </span>
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-9">
            Delivering reliable construction, transportation,
            engineering consultancy, manpower supply,
            government procurement and business solutions
            across India.
          </p>

        </motion.div>

      </section>

      {/* ===========================
          Company Story
      =========================== */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto grid lg:grid-cols-2 gap-20 items-center">

          {/* Image */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="relative"
          >

            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200"
              alt="Company"
              className="rounded-[32px] shadow-2xl"
            />

            <div className="absolute -bottom-8 -right-8 bg-primary text-white rounded-3xl shadow-2xl px-10 py-8">

              <h2 className="text-5xl font-bold">
                <Counter end={15} suffix="+" />
              </h2>

              <p className="mt-2">
                Years Experience
              </p>

            </div>

          </motion.div>

          {/* Content */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Our Story
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Delivering Excellence
              Since 2010
            </h2>

            <p className="mt-8 text-muted leading-9">
              Sarang Multi Services was established with
              a vision of providing dependable, high-quality
              services for government departments,
              educational institutions, industries and
              private organizations.
            </p>

            <p className="mt-6 text-muted leading-9">
              Over the years we have successfully completed
              numerous construction, transportation,
              engineering, manpower and consultancy
              projects while maintaining complete
              transparency and customer satisfaction.
            </p>

          </motion.div>

        </div>

      </section>
            {/* ===========================
          Mission • Vision
      =========================== */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="text-center max-w-3xl mx-auto"
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Our Purpose
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Mission, Vision &
              <span className="text-primary">
                {" "}Core Values
              </span>
            </h2>

            <p className="mt-6 text-muted leading-8 text-lg">
              Everything we do is guided by integrity,
              quality, professionalism and customer
              satisfaction.
            </p>

          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 mt-16">

            {/* Mission */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .8 }}
              className="
                bg-white
                rounded-[30px]
                p-10
                shadow-xl
                border
                border-gray-100
              "
            >

              <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl">

                <FaBullseye />

              </div>

              <h3 className="text-3xl font-bold text-secondary mt-8">
                Our Mission
              </h3>

              <p className="mt-6 text-muted leading-8">
                To deliver reliable, innovative and
                cost-effective business solutions that
                exceed customer expectations while
                maintaining the highest standards of
                quality, transparency and professionalism.
              </p>

            </motion.div>

            {/* Vision */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .8 }}
              className="
                bg-white
                rounded-[30px]
                p-10
                shadow-xl
                border
                border-gray-100
              "
            >

              <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl">

                <FaEye />

              </div>

              <h3 className="text-3xl font-bold text-secondary mt-8">
                Our Vision
              </h3>

              <p className="mt-6 text-muted leading-8">
                To become one of India's most trusted
                multi-service organizations by building
                long-term partnerships through innovation,
                quality workmanship and exceptional
                customer service.
              </p>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ===========================
          Core Values
      =========================== */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="text-center max-w-3xl mx-auto"
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Our Values
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              The Principles
              <span className="text-primary">
                {" "}We Follow
              </span>
            </h2>

          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {values.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .15 }}
                className="
                  group
                  bg-slate-50
                  rounded-[30px]
                  p-8
                  hover:bg-primary
                  transition-all
                  duration-500
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-3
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
                    group-hover:bg-white
                    group-hover:text-primary
                    transition-all
                  "
                >
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-secondary group-hover:text-white mt-7">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-muted group-hover:text-white/90">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ===========================
          Company Statistics
      =========================== */}

      <section className="py-24 bg-gradient-to-r from-primary to-primary-dark text-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="text-center">
              <h2 className="text-5xl font-bold">
                <Counter end={15} suffix="+" />
              </h2>
              <p className="mt-4 text-white/90">
                Years Experience
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold">
                <Counter end={250} suffix="+" />
              </h2>
              <p className="mt-4 text-white/90">
                Projects Completed
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold">
                <Counter end={500} suffix="+" />
              </h2>
              <p className="mt-4 text-white/90">
                Happy Clients
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold">
                <Counter end={24} suffix="/7" />
              </h2>
              <p className="mt-4 text-white/90">
                Customer Support
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ===========================
          Our Process
      =========================== */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="text-center max-w-3xl mx-auto"
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Our Process
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              How We Work
            </h2>

            <p className="mt-6 text-muted leading-8">
              Every project follows a structured process that
              ensures quality, transparency and timely delivery.
            </p>

          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {[
              {
                no: "01",
                title: "Consultation",
                desc: "Understanding your project requirements and objectives.",
              },
              {
                no: "02",
                title: "Planning",
                desc: "Preparing a complete execution strategy and timeline.",
              },
              {
                no: "03",
                title: "Execution",
                desc: "Delivering projects using experienced professionals.",
              },
              {
                no: "04",
                title: "Support",
                desc: "Providing post-project support and maintenance.",
              },
            ].map((step, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .15 }}
                className="
                  bg-white
                  rounded-[30px]
                  shadow-xl
                  p-8
                  text-center
                  hover:-translate-y-3
                  hover:shadow-2xl
                  transition-all
                  duration-500
                "
              >

                <div className="h-20 w-20 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold mx-auto">
                  {step.no}
                </div>

                <h3 className="text-2xl font-bold text-secondary mt-8">
                  {step.title}
                </h3>

                <p className="mt-5 text-muted leading-8">
                  {step.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ===========================
          CTA
      =========================== */}

      <section className="py-24 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            max-w-7xl
            w-11/12
            mx-auto
            rounded-[36px]
            bg-gradient-to-r
            from-primary
            to-primary-dark
            p-16
            text-center
            text-white
            shadow-2xl
          "
        >

          <h2 className="text-5xl font-bold">
            Let's Build Something Great Together
          </h2>

          <p className="mt-8 max-w-3xl mx-auto leading-8 text-white/90">
            Whether you need construction, transportation,
            engineering consultancy, manpower supply or
            complete business solutions, our experienced
            professionals are ready to help.
          </p>

          <Link
            to="/contact"
            className="
              inline-flex
              items-center
              gap-3
              mt-10
              bg-white
              text-primary
              px-8
              py-4
              rounded-xl
              font-semibold
              hover:scale-105
              transition-all
              duration-300
            "
          >
            Contact Us

            <FaArrowRight />

          </Link>

        </motion.div>

      </section>

    </>
  );
}