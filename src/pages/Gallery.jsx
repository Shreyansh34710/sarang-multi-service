import { useState } from "react";
import galleryData from "../data/galleryData";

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

  const images =
    active === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === active);

  return (
    <section  data-aos="fade-up" className="py-24 bg-gray-50 min-h-screen">

      <div className="w-11/12 max-w-7xl mx-auto">

        <div className="text-center">

          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Gallery
          </span>

          <h1 className="text-5xl font-bold mt-4">
            Our Recent Projects
          </h1>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
            Explore some of our successfully completed
            projects and professional services across India.
          </p>

        </div>

        {/* Filters */}

        <div className="flex flex-wrap justify-center gap-4 mt-12">

          {filters.map((item) => (

            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-6 py-3 rounded-full transition ${
                active === item
                  ? "bg-blue-600 text-white"
                  : "bg-white shadow hover:bg-blue-50"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {images.map((project) => (

            <div
              key={project.id}
              className="group overflow-hidden rounded-3xl shadow-xl bg-white"
            >

              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-6">

                <span className="text-blue-600 text-sm font-semibold uppercase">
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {project.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}