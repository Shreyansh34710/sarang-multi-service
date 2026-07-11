import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../data/servicesData";

export default function Services() {
  return (
    <>

      {/* =========================
          Hero Banner
      ========================= */}

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800"
          alt="Services"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/70"></div>

        <motion.div
          initial={{ opacity:0,y:50 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          className="relative z-10 text-center max-w-4xl w-11/12"
        >

          <span className="uppercase tracking-[5px] text-primary font-semibold">
            Our Services
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white mt-6">
            Complete Business
            <span className="text-primary">
              {" "}Solutions
            </span>
          </h1>

          <p className="text-gray-300 mt-8 leading-9 text-lg">
            From construction to engineering,
            transportation, taxation,
            manpower and procurement,
            we provide end-to-end services
            under one roof.
          </p>

        </motion.div>

      </section>

      {/* =========================
          Introduction
      ========================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto text-center">

          <span className="uppercase tracking-[4px] text-primary font-semibold">
            What We Do
          </span>

          <h2 className="text-5xl font-bold text-secondary mt-5">
            Professional Services
            Across India
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-muted leading-8">
            Sarang Multi Services provides comprehensive
            business solutions for government departments,
            educational institutions,
            industries and private organizations.
            Every service is delivered with quality,
            professionalism and transparency.
          </p>

        </div>

      </section>

      {/* =========================
          Services
      ========================= */}

      <section className="pb-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service,index)=>(

              <motion.div
                key={service.slug}
                initial={{opacity:0,y:60}}
                whileInView={{opacity:1,y:0}}
                viewport={{once:true}}
                transition={{delay:index*.1}}
                className="
                  group
                  bg-white
                  rounded-[32px]
                  overflow-hidden
                  shadow-xl
                  hover:shadow-2xl
                  hover:-translate-y-3
                  transition-all
                  duration-500
                "
              >

                <div className="relative overflow-hidden h-60">

                  <img
                    src={service.hero}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                </div>

                <div className="p-8">

                  <div className="text-primary text-4xl">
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
                    className="inline-flex items-center gap-3 mt-8 text-primary font-semibold hover:gap-5 transition-all"
                  >
                    Learn More

                    <FaArrowRight/>

                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* =========================
          Our Working Process
      ========================= */}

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
              Simple, Transparent &
              <span className="text-primary">
                {" "}Professional
              </span>
            </h2>

            <p className="mt-6 text-muted leading-8">
              Every project follows a proven workflow that
              ensures quality, transparency and timely
              delivery.
            </p>

          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {[
              {
                step: "01",
                title: "Consultation",
                desc: "Understanding your business requirements and project goals.",
              },
              {
                step: "02",
                title: "Planning",
                desc: "Preparing timelines, resources and execution strategy.",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Professional implementation with continuous monitoring.",
              },
              {
                step: "04",
                title: "Delivery",
                desc: "Successful completion with quality assurance and support.",
              },
            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .12 }}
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
                  {item.step}
                </div>

                <h3 className="text-2xl font-bold text-secondary mt-8">
                  {item.title}
                </h3>

                <p className="mt-5 text-muted leading-8">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================
          Why Clients Choose Us
      ========================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .8 }}
            >

              <span className="uppercase tracking-[4px] text-primary font-semibold">
                Why Choose Us
              </span>

              <h2 className="text-5xl font-bold text-secondary mt-5">
                Trusted By
                Government &
                Private Organizations
              </h2>

              <p className="mt-8 text-muted leading-9">
                We are committed to delivering
                professional services backed by years
                of experience, skilled professionals
                and customer-first values.
              </p>

              <ul className="space-y-5 mt-10">

                {[
                  "15+ Years Industry Experience",
                  "Professional Engineering Team",
                  "Quality Assured Execution",
                  "Government Registered Contractor",
                  "Affordable Pricing",
                  "Timely Project Delivery",
                ].map((item, index) => (

                  <li
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
                      ✓
                    </div>

                    <span className="text-lg text-secondary">
                      {item}
                    </span>

                  </li>

                ))}

              </ul>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .8 }}
            >

              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200"
                alt="Why Choose Us"
                className="rounded-[32px] shadow-2xl"
              />

            </motion.div>

          </div>

        </div>

      </section>

      {/* =========================
          FAQ
      ========================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-5xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="text-center"
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              FAQs
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Frequently Asked Questions
            </h2>

          </motion.div>

          <div className="mt-16 space-y-6">

            {[
              {
                q: "Do you undertake government projects?",
                a: "Yes. We execute projects for various government departments and institutions.",
              },
              {
                q: "Do you provide transportation services across India?",
                a: "Yes. We provide buses, cars, commercial vehicles and logistics support.",
              },
              {
                q: "Can you provide complete manpower solutions?",
                a: "Yes. Skilled, semi-skilled and unskilled manpower is available for various industries.",
              },
              {
                q: "Do you provide GST and Income Tax consultancy?",
                a: "Yes. We provide GST registration, filing, accounting and taxation consultancy.",
              },
            ].map((faq, index) => (

              <details
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 group"
              >

                <summary className="cursor-pointer font-semibold text-lg text-secondary">
                  {faq.q}
                </summary>

                <p className="mt-4 text-muted leading-8">
                  {faq.a}
                </p>

              </details>

            ))}

          </div>

        </div>

      </section>
            {/* =========================
          Call To Action
      ========================= */}

      <section className="py-24 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            max-w-7xl
            w-11/12
            mx-auto
            rounded-[36px]
            bg-gradient-to-r
            from-primary
            to-primary-dark
            text-white
            p-12
            lg:p-16
            shadow-2xl
          "
        >

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <span className="uppercase tracking-[4px] text-white/80 font-semibold">
                Ready To Get Started?
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold mt-5 leading-tight">
                Let's Turn Your
                <br />
                Ideas Into Reality
              </h2>

              <p className="mt-6 leading-8 text-white/90">
                Whether you require construction,
                engineering consultancy, transportation,
                manpower supply, procurement, taxation,
                or complete business solutions,
                our experienced team is ready to help.
              </p>

            </div>

            <div className="flex flex-wrap lg:justify-end gap-5">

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
                Get Free Quote
              </Link>

              <Link
                to="/gallery"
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
                View Projects
              </Link>

            </div>

          </div>

        </motion.div>

      </section>

    </>
  );
}