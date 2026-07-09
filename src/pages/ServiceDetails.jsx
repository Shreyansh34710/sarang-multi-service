import { Link, useParams } from "react-router-dom";
import { services } from "../data/servicesData.jsx";

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="py-32 text-center">
        <h2 className="text-4xl font-bold text-red-600">
          Service Not Found
        </h2>

        <Link
          to="/services"
          className="inline-block mt-8 bg-orange-600 text-white px-8 py-4 rounded-xl"
        >
          Back to Services
        </Link>
      </section>
    );
  }

  const relatedServices = services
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}

      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${service.hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative container mx-auto px-6 h-full flex items-center">

          <div className="max-w-3xl text-white">

            <h1 className="text-6xl font-bold">
              {service.title}
            </h1>

            <p className="mt-6 text-xl text-gray-200 leading-9">
              {service.short}
            </p>

          </div>

        </div>
      </section>

      {/* Details */}

      <section className="py-24 bg-white">

        <div className="container mx-auto px-6 grid lg:grid-cols-3 gap-12">

          {/* Left */}

          <div className="lg:col-span-2">

            <div className="text-orange-600 text-6xl mb-6">
              {service.icon}
            </div>

            <h2 className="text-4xl font-bold">
              {service.title}
            </h2>

            <p className="mt-8 text-gray-600 leading-9 text-lg">
              {service.description}
            </p>

            <h3 className="text-3xl font-bold mt-14 mb-8">
              Service Features
            </h3>

            <div className="grid md:grid-cols-2 gap-5">

              {service.features.map((feature, index) => (

                <div
                  key={index}
                  className="bg-orange-50 rounded-2xl p-5 font-medium"
                >
                  ✓ {feature}
                </div>

              ))}

            </div>

            <div className="mt-16 bg-stone-100 rounded-3xl p-10">

              <h3 className="text-3xl font-bold mb-5">
                Why Choose Sarang Multi Services?
              </h3>

              <ul className="space-y-4 text-gray-700 leading-8">

                <li>✔ Professional & Experienced Team</li>

                <li>✔ Government Project Experience</li>

                <li>✔ Timely Project Completion</li>

                <li>✔ Affordable Pricing</li>

                <li>✔ Quality Assurance</li>

                <li>✔ Customer Satisfaction</li>

              </ul>

            </div>

          </div>

          {/* Sidebar */}

          <div>

            <div className="sticky top-28">

              <div className="bg-orange-600 text-white rounded-3xl p-8">

                <h3 className="text-3xl font-bold">
                  Need This Service?
                </h3>

                <p className="mt-5 leading-8">
                  Contact our team today and get a customized quotation for your project.
                </p>

                <Link
                  to="/contact"
                  className="block text-center mt-8 bg-white text-orange-600 py-4 rounded-xl font-semibold"
                >
                  Contact Now
                </Link>

              </div>

              <div className="bg-stone-100 rounded-3xl p-8 mt-8">

                <h3 className="text-2xl font-bold mb-5">
                  Other Services
                </h3>

                <div className="space-y-4">

                  {relatedServices.map((item) => (

                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="block p-4 rounded-xl bg-white hover:bg-orange-600 hover:text-white transition"
                    >
                      {item.title}
                    </Link>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-stone-900 text-white py-24">

        <div className="container mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold">
            Ready to Start Your Project?
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-300 leading-8">
            Whether it's construction, transportation, GeM procurement,
            educational tours, GST consultancy, manpower supply or office
            solutions, our team is ready to help you.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-10 bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-semibold transition"
          >
            Get Free Consultation
          </Link>

        </div>

      </section>
    </>
  );
}