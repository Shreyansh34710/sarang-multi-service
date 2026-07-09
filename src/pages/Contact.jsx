import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);

    alert("Thank you! Your message has been sent.");

    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div data-aos="fade-up">
      {/* Hero */}

      <section  className="bg-stone-900 text-white py-24">
        <div className="container mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-300 leading-8">
            We'd love to hear from you. Whether you need construction,
            transportation, GeM procurement, educational tours,
            manpower supply or GST consultancy,
            our team is ready to help.
          </p>

        </div>
      </section>

      {/* Contact */}

      <section className="py-24 bg-stone-100">

        <div className="container mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14">

            {/* LEFT */}

            <div>

              <h2 className="text-4xl font-bold text-stone-800 mb-10">
                Get In Touch
              </h2>

              <div className="space-y-8">

                <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">

                  <FaPhoneAlt className="text-2xl text-orange-600 mt-1" />

                  <div>

                    <h3 className="font-bold text-xl">
                      Phone
                    </h3>

                    <p className="text-gray-600">
                      +91 8868803808
                    </p>

                    <p className="text-gray-600">
                      +91 9528721445
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">

                  <FaWhatsapp className="text-2xl text-green-600 mt-1" />

                  <div>

                    <h3 className="font-bold text-xl">
                      WhatsApp
                    </h3>

                    <p className="text-gray-600">
                      +91 8868803808
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">

                  <FaEnvelope className="text-2xl text-red-600 mt-1" />

                  <div>

                    <h3 className="font-bold text-xl">
                      Email
                    </h3>

                    <p className="text-gray-600">
                      info@sarangmultiservices.com
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">

                  <FaMapMarkerAlt className="text-2xl text-blue-600 mt-1" />

                  <div>

                    <h3 className="font-bold text-xl">
                      Address
                    </h3>

                    <p className="text-gray-600">
                      Meerut, Uttar Pradesh, India
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">

                  <FaClock className="text-2xl text-orange-600 mt-1" />

                  <div>

                    <h3 className="font-bold text-xl">
                      Working Hours
                    </h3>

                    <p className="text-gray-600">
                      Monday - Saturday
                    </p>

                    <p className="text-gray-600">
                      9:00 AM - 7:00 PM
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="bg-white rounded-3xl shadow-xl p-10">

              <h2 className="text-3xl font-bold mb-8">
                Send Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full border rounded-xl p-4"
                />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full border rounded-xl p-4"
                />

                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full border rounded-xl p-4"
                />

                <textarea
                  rows="6"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Message"
                  required
                  className="w-full border rounded-xl p-4"
                />

                <button
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-semibold transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Google Map */}

      <section className="pb-24 bg-stone-100">

        <div className="container mx-auto px-6">

          <div className="overflow-hidden rounded-3xl shadow-xl">

            <iframe
              title="Location"
              src="https://www.google.com/maps?q=Meerut,Uttar%20Pradesh&output=embed"
              width="100%"
              height="500"
              loading="lazy"
              allowFullScreen
            />

          </div>

        </div>

      </section>
    </div>
  );
}