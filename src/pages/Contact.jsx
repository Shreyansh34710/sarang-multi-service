import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      toast.success("Inquiry sent successfully!");

      form.current.reset();
    } catch (error) {
      console.error(error);

      toast.error("Unable to send inquiry.");
    }

    setLoading(false);
  };

  return (
    <>
      {/* ================= HERO ================= */}

      <section className="relative h-[55vh] overflow-hidden">

        <img
          src="/images/educational-tour/9.jpeg"
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-900/75"></div>

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl w-11/12 mx-auto">

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >

              <span className="uppercase tracking-[5px] text-primary font-semibold">

                Contact Us

              </span>

              <h1 className="text-5xl lg:text-7xl font-bold text-white mt-6 leading-tight">

                Let's Build
                <br />
                Something Great

              </h1>

              <p className="text-white/90 mt-8 text-lg leading-9">

                We'd love to hear about your project.
                Whether you need construction,
                engineering, manpower, transportation,
                GeM procurement, GST consultancy or
                any other service, our team is ready
                to help.

              </p>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================= CONTACT INFO ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-slate-50 rounded-3xl p-8 shadow-xl"
            >

              <FaPhoneAlt className="text-primary text-4xl" />

              <h3 className="text-2xl font-bold mt-6">

                Phone

              </h3>

              <p className="text-gray-600 mt-4">

                +91 8868803808
                

              </p>
              <p className="text-gray-600 mt-4">

                +91 9528721445
                

              </p>

            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-slate-50 rounded-3xl p-8 shadow-xl"
            >

              <FaEnvelope className="text-primary text-4xl" />

              <h3 className="text-2xl font-bold mt-6">

                Email

              </h3>

              <p className="text-gray-600 mt-4">

                mjsgroup11@gmail.com
                

              </p>
              <p className="text-gray-600 mt-4">

                madhavesmm@gmail.com
                

              </p>

              

            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-slate-50 rounded-3xl p-8 shadow-xl"
            >

              <FaMapMarkerAlt className="text-primary text-4xl" />

              <h3 className="text-2xl font-bold mt-6">

                Office

              </h3>

              <p className="text-gray-600 mt-4">

                HC 339 GANGANAGAR MEERUT

              </p>

            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-slate-50 rounded-3xl p-8 shadow-xl"
            >

              <FaClock className="text-primary text-4xl" />

              <h3 className="text-2xl font-bold mt-6">

                Working Hours

              </h3>

              <p className="text-gray-600 mt-4">

                24×7
              </p>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================= CONTACT FORM ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl w-11/12 mx-auto">

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left Content */}

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <span className="uppercase tracking-[4px] text-primary font-semibold">

                Get In Touch

              </span>

              <h2 className="text-5xl font-bold text-secondary mt-5 leading-tight">

                Tell Us About
                <br />
                Your Project

              </h2>

              <p className="mt-8 text-gray-600 leading-8">

                Fill out the enquiry form and our experts will
                contact you shortly with the best solution,
                pricing and project guidance.

              </p>

              <div className="mt-12 space-y-8">

                <div className="flex gap-5">

                  <div className="h-14 w-14 rounded-full bg-primary text-white flex items-center justify-center">

                    <FaWhatsapp />

                  </div>

                  <div>

                    <h4 className="font-bold text-xl">

                      WhatsApp Support

                    </h4>

                    <p className="text-gray-600 mt-2">

                      Available 24×7

                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <div className="h-14 w-14 rounded-full bg-primary text-white flex items-center justify-center">

                    <FaEnvelope />

                  </div>

                  <div>

                    <h4 className="font-bold text-xl">

                      Email Support

                    </h4>

                    <p className="text-gray-600 mt-2">

                      Response within 24 Hours

                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <div className="h-14 w-14 rounded-full bg-primary text-white flex items-center justify-center">

                    <FaClock />

                  </div>

                  <div>

                    <h4 className="font-bold text-xl">

                      Working Hours

                    </h4>

                    <p className="text-gray-600 mt-2">

                      24×7

                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

            {/* Contact Form */}

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-[30px] shadow-2xl p-10"
            >

              <form
                ref={form}
                onSubmit={sendEmail}
                className="space-y-6"
              >

                <div className="grid md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="user_name"
                    placeholder="Full Name"
                    required
                    className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-primary"
                  />

                  <input
                    type="email"
                    name="user_email"
                    placeholder="Email Address"
                    required
                    className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-primary"
                  />

                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    required
                    className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-primary"
                  />

                  <select
                    name="service"
                    required
                    className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-primary"
                  >

                    <option value="">
                      Select Service
                    </option>

                    <option value="Construction & Maintenance">
                      Construction & Maintenance
                    </option>

                    <option value="Educational Tours">
                      Educational Tours
                    </option>

                    <option value="Vehicle Hiring">
                      Vehicle Hiring
                    </option>

                    <option value="GeM Procurement">
                      GeM Procurement
                    </option>

                    <option value="GST & ITR Consultancy">
                      GST & ITR Consultancy
                    </option>

                    <option value="Office Supplies">
                      Office Supplies
                    </option>

                    <option value="Manpower Supply">
                      Manpower Supply
                    </option>

                    <option value="Event Management">
                      Event Management
                    </option>

                    <option value="Material Supply">
                      Material Supply
                    </option>

                    <option value="Engineering Services">
                      Engineering Services
                    </option>

                  </select>

                </div>

                <textarea
                  name="message"
                  rows="6"
                  required
                  placeholder="Tell us about your project..."
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none resize-none focus:border-primary"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Send Inquiry
                    </>
                  )}

                </button>

              </form>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================= GOOGLE MAP ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >

            <span className="uppercase tracking-[4px] text-primary font-semibold">

              Visit Us

            </span>

            <h2 className="text-5xl font-bold text-secondary mt-5">

              Our Office Location

            </h2>

            <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">

              Meet our team, discuss your project requirements,
              and explore how Sarang Multi Services can help you
              with construction, engineering, transportation,
              procurement, consultancy and many other services.

            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: .95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="overflow-hidden rounded-[32px] shadow-2xl"
          >

            <iframe
              title="Sarang Multi Services Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.385277268755!2d77.75561097542845!3d29.0055816754631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c7adac777fbd9%3A0xd988f9b3d84db418!2sI-339%2C%20I-Pocket%2C%20Ganga%20Nagar%2C%20Meerut%2C%20Uttar%20Pradesh%20250001!5e0!3m2!1sen!2sin!4v1783843724356!5m2!1sen!2sin"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full rounded-[30px] shadow-2xl"
            />

          </motion.div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="py-24 bg-gradient-to-r from-primary to-primary-dark">

        <div className="max-w-7xl w-11/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="text-center text-white"
          >

            <span className="uppercase tracking-[4px] font-semibold">

              Ready To Work With Us?

            </span>

            <h2 className="text-5xl md:text-6xl font-bold mt-6">

              Let's Build Something Great Together

            </h2>

            <p className="max-w-3xl mx-auto mt-8 text-white/90 leading-8">

              Whether you're planning a construction project,
              looking for manpower, transportation,
              educational tours, GST consultancy,
              office supplies or engineering services,
              we're here to help.

            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-12">

              <a
                href="tel:+918868803808"
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300"
              >

                <FaPhoneAlt className="inline mr-2" />

                Call Now

              </a>

              <a
                href="https://wa.me/918868803808"
                target="_blank"
                rel="noreferrer"
                className="border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary transition duration-300"
              >

                <FaWhatsapp className="inline mr-2" />

                WhatsApp Us

              </a>

            </div>

          </motion.div>

        </div>

      </section>

    </>
  );
}