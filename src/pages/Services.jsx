import { Link } from "react-router-dom";
import { services } from "../data/servicesData.jsx";

export default function Services() {
  return (
    <div data-aos="fade-up">
      {/* Hero Section */}
      <section className="bg-stone-900 text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Our Services</h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-300 leading-8">
            Sarang Multi Services offers comprehensive business solutions for
            government departments, educational institutions, industries,
            hospitals, corporate organizations, and private clients across
            India.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service) => (
              <div
                key={service.slug}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              >
                <img
                  src={service.hero}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-8">
                  <div className="text-blue-600 text-5xl mb-5">
                    {service.icon}
                  </div>

                  <h2 className="text-2xl font-bold mb-4">
                    {service.title}
                  </h2>

                  <p className="text-gray-600 leading-7 mb-6">
                    {service.short}
                  </p>

                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-block bg-blue-600 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Looking for a Custom Business Solution?
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-orange-100 leading-8">
            Whether it's construction, transportation, GeM procurement,
            manpower supply, GST consultancy, office supplies, or engineering
            services, our team is ready to assist you with reliable and
            cost-effective solutions.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-10 bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-stone-100 transition"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}