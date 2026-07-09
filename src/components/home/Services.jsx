import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../../data/servicesData";

export default function Services() {
  return (
    <section data-aos="fade-up" className="py-24 bg-gray-50">
      <div  data-aos="zoom-in" className="max-w-7xl w-11/12 mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-widest">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            Complete Business Solutions Under One Roof
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Sarang Multi Services offers a wide range of professional
            services for government departments, educational institutions,
            businesses and private organizations across India.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              data-aos="zoom-in"
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={service.hero}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="text-primary text-5xl mb-5">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {service.short}
                </p>

                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 mt-8 text-primary font-semibold hover:gap-4 transition-all"
                >
                  Learn More
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900">
            Looking for a Custom Business Solution?
          </h3>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Contact our experts today to discuss your project requirements.
            We provide reliable, cost-effective and timely solutions tailored
            to your needs.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-8 bg-primary text-white px-8 py-4 rounded-xl hover:scale-105 transition duration-300"
          >
            Request a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}