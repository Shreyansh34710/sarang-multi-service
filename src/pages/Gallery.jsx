import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "../data/servicesData";
import { FaSearchPlus, FaTimes } from "react-icons/fa";

const filters = [
  "All",
  "Construction",
  "Transportation",
  "Education",
  "Office",
  "Engineering",
];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

 const galleryData = services.flatMap((service) =>
  service.gallery.map((image, index) => ({
    id: `${service.id}-${index}`,
    image,
    title: service.title,
    category: service.category,
    slug: service.slug,
  }))
);

const images =
  active === "All"
    ? galleryData
    : galleryData.filter(
        (item) => item.category === active
      );

      
  return (
    <>
      {/* Hero */}

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800"
          alt="Gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/70"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="relative z-10 text-center max-w-4xl w-11/12"
        >
          <span className="uppercase tracking-[5px] text-primary font-semibold">
            Gallery
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white mt-6">
            Our Recent Projects
          </h1>

          <p className="text-gray-300 mt-8 text-lg leading-9">
            A showcase of our construction,
            engineering, transportation,
            procurement and business solutions
            delivered across India.
          </p>
        </motion.div>

      </section>

      {/* Gallery */}

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          {/* Filter */}

          <div className="flex flex-wrap justify-center gap-4 mb-16">

            {filters.map((item) => (

              <button
                key={item}
                onClick={() => setActive(item)}
                className={`
                  px-6 py-3 rounded-full font-medium
                  transition-all duration-300
                  ${
                    active === item
                      ? "bg-primary text-white shadow-xl"
                      : "bg-white shadow hover:bg-primary hover:text-white"
                  }
                `}
              >
                {item}
              </button>

            ))}

          </div>

          {/* Images */}

          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >

            {images.map((project, index) => (

              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .08 }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[30px]
                  shadow-xl
                  cursor-pointer
                "
                onClick={() => setSelected(project)}
              >

                <img
                  src={project.image}
                  alt={project.title}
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
                    bg-gradient-to-t
                    from-black/80
                    via-black/20
                    to-transparent
                    opacity-0
                    group-hover:opacity-100
                    transition
                    duration-500
                    flex
                    flex-col
                    justify-end
                    p-8
                  "
                >

                  <span className="text-primary text-sm uppercase font-semibold">

                    {project.category}

                  </span>

                  <h3 className="text-white text-2xl font-bold mt-2">

                    {project.title}

                  </h3>

                  <div className="mt-5">

                    <div className="h-12 w-12 rounded-full bg-white text-primary flex items-center justify-center">

                      <FaSearchPlus />

                    </div>

                  </div>

                </div>

              </motion.div>

            ))}

          </motion.div>

        </div>

      </section>

      {/* Lightbox */}

      <AnimatePresence>

        {selected && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="
              fixed
              inset-0
              bg-black/80
              z-50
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
              className="relative max-w-5xl w-full"
            >

              <button
                onClick={() => setSelected(null)}
                className="
                  absolute
                  -top-14
                  right-0
                  text-white
                  text-3xl
                "
              >
                <FaTimes />
              </button>

              <img
                src={selected.image}
                alt={selected.title}
                className="rounded-3xl w-full max-h-[80vh] object-cover"
              />

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}