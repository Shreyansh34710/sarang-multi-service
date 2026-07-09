import { useParams, Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { services } from "../data/servicesData";

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold">404</h1>
          <p className="text-gray-600 mt-4">Service not found.</p>

          <Link
            to="/services"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Back to Services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative h-[420px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${service.hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold">
            {service.title}
          </h1>

          <p className="mt-5 max-w-3xl mx-auto px-5">
            {service.short}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl w-11/12 mx-auto grid lg:grid-cols-3 gap-12">

          {/* Left */}
          <div className="lg:col-span-2">

            <img
              src={service.hero}
              alt={service.title}
              className="rounded-3xl w-full h-[450px] object-cover shadow-xl"
            />

            <h2 className="text-4xl font-bold mt-10">
              About this Service
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              {service.description}
            </p>

            <h3 className="text-3xl font-bold mt-12">
              What's Included
            </h3>

            <div className="grid md:grid-cols-2 gap-5 mt-8">

              {service.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl p-4"
                >
                  <FaCheckCircle className="text-green-500" />

                  <span>{feature}</span>

                </div>

              ))}

            </div>

          </div>

          {/* Sidebar */}
          <div>

            <div className="sticky top-24 bg-white rounded-3xl shadow-xl p-8">

              <h3 className="text-2xl font-bold">
                Need This Service?
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Contact our experts today for a free consultation
                and quotation.
              </p>

              <a
                href="tel:+91XXXXXXXXXX"
                className="flex items-center justify-center gap-3 bg-blue-600 text-white rounded-xl py-4 mt-8 hover:bg-blue-700 transition"
              >
                <FaPhoneAlt />
                Call Now
              </a>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-green-500 text-white rounded-xl py-4 mt-4 hover:bg-green-600 transition"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <Link
                to="/contact"
                className="flex items-center justify-center gap-3 border border-blue-600 text-blue-600 rounded-xl py-4 mt-4 hover:bg-blue-600 hover:text-white transition"
              >
                Request Quote
                <FaArrowRight />
              </Link>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}