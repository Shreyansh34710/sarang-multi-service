import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../../data/servicesData";

export default function GalleryPreview() {

  const galleryImages = services
    .filter((service) => service.gallery?.length > 0)
    .map((service) => ({
      id: service.id,
      title: service.title,
      image: service.gallery[0],
      slug: service.slug,
      category: service.category,
    }));


  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">

      <div className="max-w-7xl w-11/12 mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="uppercase tracking-[5px] text-primary font-semibold">

            Our Gallery

          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-secondary mt-5">

            Recent Projects

          </h2>

          <p className="text-gray-600 mt-6 leading-8">

            Explore some of our completed projects across
            construction, transportation, engineering,
            procurement and consultancy services.

          </p>

        </motion.div>

        {/* Gallery */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {galleryImages.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >

              <Link
                to={`/services/${item.slug}`}
                className="
                  group
                  block
                  relative
                  overflow-hidden
                  rounded-[28px]
                  shadow-xl
                "
              >

                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-72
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
                    bg-gradient-to-t
                    from-black/90
                    via-black/20
                    to-transparent
                    flex
                    items-end
                    opacity-0
                    group-hover:opacity-100
                    transition
                    duration-500
                  "
                >

                  <div className="p-7">

                    <span className="text-primary text-sm font-semibold uppercase">

                      {item.category}

                    </span>

                    <h3 className="text-white text-2xl font-bold mt-2">

                      {item.title}

                    </h3>

                    <div className="flex items-center gap-2 mt-4 text-white">

                      View Service

                      <FaArrowRight />

                    </div>

                  </div>

                </div>

              </Link>

            </motion.div>

          ))}

        </div>

        {/* CTA */}

        <div className="text-center mt-16">

          <Link
            to="/gallery"
            className="
              inline-flex
              items-center
              gap-3
              bg-primary
              text-white
              px-8
              py-4
              rounded-xl
              hover:scale-105
              transition-all
              duration-300
            "
          >

            View Complete Gallery

            <FaArrowRight />

          </Link>

        </div>

      </div>

    </section>
  );
}