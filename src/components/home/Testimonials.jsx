import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Public Works Department",
    designation: "Government Client",
    feedback:
      "Sarang Multi Services completed our infrastructure project with excellent quality and within the committed timeline. Their professionalism and dedication were highly impressive.",
  },
  {
    id: 2,
    name: "ABC Public School",
    designation: "Educational Institution",
    feedback:
      "The educational tour organized by their team was safe, well-planned, and highly informative. Students and staff had a wonderful experience.",
  },
  {
    id: 3,
    name: "Private Business Client",
    designation: "Corporate Client",
    feedback:
      "Their GST consultancy and office supply services saved us both time and money. We strongly recommend Sarang Multi Services.",
  },
];

export default function Testimonials() {
  return (
    <section data-aos="fade-up" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto w-11/12">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-8">
            We are proud to have built long-lasting relationships with
            government departments, educational institutions and private
            organizations across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              data-aos="flip-left"
              className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <FaQuoteLeft className="text-blue-600 text-4xl mb-6" />

              <div className="flex mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-gray-600 leading-7 italic">
                "{item.feedback}"
              </p>

              <div className="mt-8 border-t pt-5">
                <h4 className="font-bold text-lg text-gray-900">
                  {item.name}
                </h4>

                <p className="text-gray-500">
                  {item.designation}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-400">15+</h3>
            <p className="text-gray-300 mt-2">Years Experience</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-400">250+</h3>
            <p className="text-gray-300 mt-2">Projects</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-400">500+</h3>
            <p className="text-gray-300 mt-2">Happy Clients</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-400">24×7</h3>
            <p className="text-gray-300 mt-2">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}