import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl w-11/12 mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Contact Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            Let's Discuss Your Project
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
            Whether you need construction, transportation, manpower,
            taxation or any other business service, our team is ready to help.
          </p>
        </div>

        <div data-aos="fade-up" className="grid lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h3 className="text-2xl font-bold mb-6">
              Send Us an Inquiry
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Service Required"
                className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Tell us about your project..."
                className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
              >
                Send Inquiry
              </button>

            </form>

          </div>

          {/* Contact Information */}
          <div className="space-y-6">

            <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">
              <FaPhoneAlt className="text-blue-600 text-3xl mt-1" />

              <div>
                <h4 className="font-bold text-lg">
                  Phone
                </h4>

                <p className="text-gray-600">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">
              <FaEnvelope className="text-blue-600 text-3xl mt-1" />

              <div>
                <h4 className="font-bold text-lg">
                  Email
                </h4>

                <p className="text-gray-600">
                  info@sarangmultiservices.com
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">
              <FaMapMarkerAlt className="text-blue-600 text-3xl mt-1" />

              <div>
                <h4 className="font-bold text-lg">
                  Office Address
                </h4>

                <p className="text-gray-600">
                  Add your complete office address here.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">
              <FaWhatsapp className="text-green-500 text-3xl mt-1" />

              <div>
                <h4 className="font-bold text-lg">
                  WhatsApp
                </h4>

                <p className="text-gray-600">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">
              <FaClock className="text-blue-600 text-3xl mt-1" />

              <div>
                <h4 className="font-bold text-lg">
                  Working Hours
                </h4>

                <p className="text-gray-600">
                  Monday – Saturday
                </p>

                <p className="text-gray-600">
                  9:00 AM – 6:00 PM
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Map */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb="
            width="100%"
            height="450"
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>

      </div>
    </section>
  );
}