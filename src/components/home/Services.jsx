import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../../data/servicesData";

export default function Services() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* Background Blur */}

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"></div>

      <div className="relative max-w-7xl w-11/12 mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >

          <span className="uppercase tracking-[5px] text-primary font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-5 text-secondary">
            Complete Business
            <span className="text-primary">
              {" "}Solutions
            </span>
          </h2>

          <p className="mt-7 text-muted leading-8 text-lg">
            Sarang Multi Services provides comprehensive solutions
            for government departments, educational institutions,
            businesses and private organizations across India.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .12 }}
              viewport={{ once: true }}
              className="
                group
                bg-white
                rounded-[30px]
                overflow-hidden
                shadow-xl
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-500
              "
            >

              {/* Image */}

              <div className="relative overflow-hidden h-60">

                <img
                  src={service.hero}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

              </div>

              {/* Content */}

              <div className="p-8">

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
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-secondary mt-6">
                  {service.title}
                </h3>

                <p className="mt-4 text-muted leading-8">
                  {service.short}
                </p>

                <Link
                  to={`/services/${service.slug}`}
                  className="
                    inline-flex
                    items-center
                    gap-3
                    mt-8
                    text-primary
                    font-semibold
                    hover:gap-5
                    transition-all
                    duration-300
                  "
                >
                  Learn More

                  <FaArrowRight />

                </Link>

              </div>

            </motion.div>

          ))}

        </div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="
            mt-24
            rounded-[36px]
            bg-gradient-to-r
            from-primary
            to-primary-dark
            text-white
            p-12
            lg:p-16
            text-center
            shadow-2xl
          "
        >

          <h2 className="text-4xl font-bold">
            Looking For A Custom Business Solution?
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-white/90 leading-8">
            Contact our experienced team today.
            We deliver reliable, cost-effective and
            professional solutions tailored to your
            organization.
          </p>

          <Link
            to="/contact"
            className="
              inline-block
              mt-10
              bg-white
              text-primary
              font-semibold
              px-8
              py-4
              rounded-xl
              shadow-xl
              hover:scale-105
              transition-all
              duration-300
            "
          >
            Request Free Quote
          </Link>

        </motion.div>

      </div>

    </section>
  );
}