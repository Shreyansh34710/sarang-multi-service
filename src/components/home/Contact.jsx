import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-600 uppercase tracking-widest font-semibold">
            Contact Us
          </span>

          <h2 className="text-5xl font-bold text-stone-800 mt-4">
            Let's Work Together
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            Contact Sarang Multi Services for construction, educational tours,
            GeM procurement, GST services, manpower, transportation, office
            supplies and more.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Details */}

          <div className="bg-white rounded-3xl shadow-lg p-10">
            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">
              <div className="flex gap-5">
                <FaPhoneAlt className="text-2xl text-orange-600 mt-1" />

                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p>+91 8868803808</p>
                  <p>+91 9528721445</p>
                </div>
              </div>

              <div className="flex gap-5">
                <FaWhatsapp className="text-2xl text-green-500 mt-1" />

                <div>
                  <h4 className="font-bold">WhatsApp</h4>
                  <p>+91 8868803808</p>
                </div>
              </div>

              <div className="flex gap-5">
                <FaEnvelope className="text-2xl text-red-500 mt-1" />

                <div>
                  <h4 className="font-bold">Email</h4>
                  <p>info@sarangmultiservices.com</p>
                </div>
              </div>

              <div className="flex gap-5">
                <FaMapMarkerAlt className="text-2xl text-blue-500 mt-1" />

                <div>
                  <h4 className="font-bold">Office</h4>
                  <p>Meerut, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}

          <div className="bg-white rounded-3xl shadow-lg p-10">
            <h3 className="text-3xl font-bold mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                placeholder="Phone"
                className="w-full border rounded-xl p-4"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="w-full border rounded-xl p-4"
              />

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}