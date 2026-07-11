import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaTimes,
  FaSearchPlus,
  FaPhoneAlt,
  FaWhatsapp,
  FaBuilding,
} from "react-icons/fa";

import { services } from "../data/servicesData";

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = services.find((item) => item.slug === slug);

  const [selectedImage, setSelectedImage] = useState(null);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const process = [
    {
      step: "01",
      title: "Requirement Analysis",
      desc: "Understanding your project requirements and objectives.",
    },
    {
      step: "02",
      title: "Planning",
      desc: "Preparing strategy, timeline and resource allocation.",
    },
    {
      step: "03",
      title: "Execution",
      desc: "Professional execution by our experienced team.",
    },
    {
      step: "04",
      title: "Quality Delivery",
      desc: "Inspection, testing and successful project completion.",
    },
  ];

  const benefits = [
    "Experienced Professionals",
    "Government Registered Contractor",
    "Affordable Pricing",
    "Quality Assurance",
    "On-Time Delivery",
    "24×7 Customer Support",
  ];

  const faq = [
    {
      q: "How do I request a quotation?",
      a: "Simply contact us through our Contact page, WhatsApp or phone. Our team will discuss your requirements and provide a detailed quotation.",
    },
    {
      q: "Do you work across India?",
      a: "Yes. Sarang Multi Services provides services for government departments, institutions and private organizations across India.",
    },
    {
      q: "Can you customize solutions?",
      a: "Absolutely. Every project is customized according to client requirements, budget and timeline.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>{service.seoTitle}</title>

        <meta
          name="description"
          content={service.seoDescription}
        />
      </Helmet>

      {/* ================= HERO ================= */}

      <section className="relative h-[70vh] overflow-hidden">

        <img
          src={service.hero}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-900/70"></div>

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl w-11/12 mx-auto">

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .8 }}
              className="max-w-3xl"
            >

              <span className="uppercase tracking-[5px] text-primary font-semibold">

                Our Service

              </span>

              <h1 className="text-5xl lg:text-7xl font-bold text-white mt-6 leading-tight">

                {service.heroTitle}

              </h1>

              <p className="text-white/90 mt-8 text-lg leading-9">

                {service.heroSubtitle}

              </p>

              <div className="flex flex-wrap gap-5 mt-10">

                <Link
                  to="/contact"
                  className="
                    bg-primary
                    text-white
                    px-8
                    py-4
                    rounded-xl
                    hover:scale-105
                    transition
                  "
                >
                  Request Quote
                </Link>

                <a
                  href="tel:+919999999999"
                  className="
                    bg-white
                    text-secondary
                    px-8
                    py-4
                    rounded-xl
                    flex
                    items-center
                    gap-3
                    hover:scale-105
                    transition
                  "
                >
                  <FaPhoneAlt />

                  Call Now

                </a>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================= OVERVIEW ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity:0,y:50 }}
            whileInView={{ opacity:1,y:0 }}
            viewport={{ once:true }}
            transition={{ duration:.8 }}
            className="grid lg:grid-cols-2 gap-20 items-center"
          >

            <div>

              <span className="uppercase tracking-[4px] text-primary font-semibold">

                Overview

              </span>

              <h2 className="text-5xl font-bold mt-5 text-secondary">

                {service.title}

              </h2>

              <p className="mt-8 text-gray-600 leading-9">

                {service.description}

              </p>

            </div>

            <div className="bg-slate-50 rounded-3xl p-10 shadow-xl">

              <div className="text-6xl text-primary mb-6">

                {service.icon}

              </div>

              <h3 className="text-3xl font-bold text-secondary">

                Why Choose This Service?

              </h3>

              <p className="mt-5 text-gray-600 leading-8">

                Our experienced professionals ensure quality,
                transparency and timely delivery for every
                project regardless of size.

              </p>

            </div>

          </motion.div>

        </div>

      </section>

            {/* ================= FEATURES ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="text-center max-w-3xl mx-auto">

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Our Features
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              What's Included
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Every project is executed with professionalism,
              transparency and strict quality standards.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {service.features.map((feature, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-xl
                  hover:-translate-y-2
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >

                <div className="
                  h-16
                  w-16
                  rounded-2xl
                  bg-primary/10
                  text-primary
                  flex
                  items-center
                  justify-center
                  text-3xl
                ">

                  <FaCheckCircle />

                </div>

                <h3 className="mt-6 text-xl font-bold text-secondary">

                  {feature}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= GALLERY ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="text-center">

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Project Gallery
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Recent Work
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
              Explore some of our completed projects related to this service.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {service.gallery.map((image, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, scale: .9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * .08 }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  shadow-xl
                  cursor-pointer
                "
                onClick={() => setSelectedImage(image)}
              >

                <img
                  src={image}
                  alt={`${service.title} ${index + 1}`}
                  className="
                    h-80
                    w-full
                    object-cover
                    group-hover:scale-110
                    transition
                    duration-700
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-black/50
                    opacity-0
                    group-hover:opacity-100
                    transition
                    duration-300
                    flex
                    items-center
                    justify-center
                  "
                >

                  <div
                    className="
                      h-16
                      w-16
                      rounded-full
                      bg-white
                      text-primary
                      flex
                      items-center
                      justify-center
                      text-2xl
                    "
                  >

                    <FaSearchPlus />

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= LIGHTBOX ================= */}

      <AnimatePresence>

        {selectedImage && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="
              fixed
              inset-0
              z-[999]
              bg-black/90
              flex
              items-center
              justify-center
              p-6
            "
          >

            <motion.div
              initial={{ scale: .8 }}
              animate={{ scale: 1 }}
              exit={{ scale: .8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >

              <button
                onClick={() => setSelectedImage(null)}
                className="
                  absolute
                  -top-14
                  right-0
                  text-white
                  text-4xl
                "
              >

                <FaTimes />

              </button>

              <img
                src={selectedImage}
                alt=""
                className="
                  rounded-3xl
                  w-full
                  max-h-[85vh]
                  object-contain
                "
              />

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

            {/* ================= BENEFITS ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="text-center">

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Benefits of Our Service
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
              We focus on quality, transparency and customer satisfaction
              while delivering every project with professionalism.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {benefits.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="
                  bg-white
                  rounded-3xl
                  shadow-xl
                  p-8
                  hover:-translate-y-2
                  hover:shadow-2xl
                  transition-all
                  duration-300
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
                  "
                >

                  <FaBuilding />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-secondary">

                  {item}

                </h3>

                <p className="mt-4 text-gray-600 leading-7">

                  Our experienced professionals ensure every project
                  is completed with superior quality, transparency
                  and timely execution.

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= PROCESS ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="text-center">

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Working Process
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              How We Work
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
              Every project follows a systematic process to ensure
              quality, transparency and timely completion.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {process.map((step, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="
                  relative
                  bg-slate-50
                  rounded-3xl
                  p-8
                  text-center
                  shadow-xl
                  hover:-translate-y-2
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    h-20
                    w-20
                    rounded-full
                    bg-primary
                    text-white
                    flex
                    items-center
                    justify-center
                    text-2xl
                    font-bold
                    mx-auto
                  "
                >

                  {step.step}

                </div>

                <h3 className="mt-8 text-2xl font-bold text-secondary">

                  {step.title}

                </h3>

                <p className="mt-4 text-gray-600 leading-7">

                  {step.desc}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

            {/* ================= FAQ ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-5xl w-11/12 mx-auto">

          <div className="text-center">

            <span className="uppercase tracking-[4px] text-primary font-semibold">
              Frequently Asked Questions
            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">
              Got Questions?
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Here are some commonly asked questions about this service.
            </p>

          </div>

          <div className="space-y-6 mt-16">

            {faq.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="
                  bg-white
                  rounded-3xl
                  shadow-lg
                  p-8
                "
              >

                <h3 className="text-2xl font-bold text-secondary">

                  {item.q}

                </h3>

                <p className="mt-4 text-gray-600 leading-8">

                  {item.a}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="py-24">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="
              rounded-[36px]
              bg-gradient-to-r
              from-primary
              to-primary-dark
              text-white
              p-12
              lg:p-16
              relative
              overflow-hidden
            "
          >

            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

              <div>

                <span className="uppercase tracking-[4px] text-white/80 font-semibold">

                  Let's Work Together

                </span>

                <h2 className="text-5xl font-bold mt-5 leading-tight">

                  Ready To Start Your Project?

                </h2>

                <p className="mt-6 text-white/90 leading-8 max-w-2xl">

                  Contact our experienced team today and get
                  a customized solution tailored to your
                  requirements.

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
                  "
                >

                  Contact Us

                </Link>

                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    border-2
                    border-white
                    px-8
                    py-4
                    rounded-xl
                    flex
                    items-center
                    gap-3
                    hover:bg-white
                    hover:text-primary
                    transition-all
                    duration-300
                  "
                >

                  <FaWhatsapp />

                  WhatsApp

                </a>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================= BACK BUTTON ================= */}

      <section className="pb-24">

        <div className="max-w-7xl w-11/12 mx-auto">

          <Link
            to="/services"
            className="
              inline-flex
              items-center
              gap-3
              bg-slate-100
              px-7
              py-4
              rounded-xl
              font-semibold
              hover:bg-primary
              hover:text-white
              transition-all
              duration-300
            "
          >

            <FaArrowLeft />

            Back to Services

          </Link>

        </div>

      </section>

    </>
  );
}