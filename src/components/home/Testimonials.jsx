import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft, FaUserCircle } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Shri Anil Kumar",
    designation: "Regional Employment Ofiice Saharanpur",
    feedback:
      "Sarang Multi Services completed our infrastructure project with excellent quality and within the committed timeline. Their professionalism and dedication were highly impressive.",
  },
  {
    id: 2,
    name: "Shri Rajes Srivas",
    designation: "DIOS Office Muzaffarnagar UP",
    feedback:
      "The educational tour organized by their team was safe, well-planned, and highly informative. Students and staff had a wonderful experience.",
  },
  {
    id: 3,
    name: "Shri Nitesh Kumar",
    designation: "Zila Alpsankhyak kalyan Office",
    feedback:
      "Their GST consultancy and office supply services saved us both time and money. We strongly recommend Sarang Multi Services.",
  },
];

const stats = [
  {
    number: "15+",
    title: "Years Experience",
  },
  {
    number: "250+",
    title: "Projects",
  },
  {
    number: "500+",
    title: "Happy Clients",
  },
  {
    number: "24/7",
    title: "Support",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">

      {/* Background */}

      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl w-11/12 mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="uppercase tracking-[4px] text-primary font-semibold">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-5 text-white">
            What Our Clients
            <span className="text-primary">
              {" "}Say
            </span>
          </h2>

          <p className="mt-6 text-gray-300 leading-8 text-lg">
            We are proud to have earned the trust of government
            departments, educational institutions and businesses
            across India.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {testimonials.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .15 }}
              viewport={{ once: true }}
              className="
                bg-white/10
                backdrop-blur-lg
                border
                border-white/10
                rounded-[30px]
                p-8
                hover:-translate-y-3
                hover:bg-white/15
                transition-all
                duration-500
              "
            >

              <FaQuoteLeft className="text-primary text-5xl mb-6" />

              <div className="flex gap-1 text-yellow-400 mb-5">

                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}

              </div>

              <p className="text-gray-200 italic leading-8">
                "{item.feedback}"
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">

                <FaUserCircle className="text-5xl text-primary" />

                <div>

                  <h4 className="text-white font-bold text-lg">
                    {item.name}
                  </h4>

                  <p className="text-gray-400">
                    {item.designation}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Statistics */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24"
        >

          {stats.map((item, index) => (

            <div
              key={index}
              className="
                text-center
                bg-white/5
                rounded-3xl
                p-8
                border
                border-white/10
              "
            >

              <h3 className="text-5xl font-bold text-primary">
                {item.number}
              </h3>

              <p className="text-gray-300 mt-4">
                {item.title}
              </p>

            </div>

          ))}

        </motion.div>

      </div>

    </section>
  );
}