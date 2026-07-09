import { Link } from "react-router-dom";
import { services } from "../../data/servicesData.jsx";

export default function Services() {
  return (
    <section className="py-24 bg-white">

      <div className="container mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-stone-800">
            Our Services
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
            We provide comprehensive business solutions for government,
            educational institutions, industries, and private organizations.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => (

            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="bg-stone-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >

              <img
                src={service.hero}
                alt={service.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <div className="text-4xl text-orange-600 mb-5">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {service.short}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}