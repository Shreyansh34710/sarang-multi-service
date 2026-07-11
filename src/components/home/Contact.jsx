import { motion } from "framer-motion";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
  <section className="relative py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

    {/* Background */}

    <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>

    <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"></div>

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
          Contact Us
        </span>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-5 text-secondary">
          Let's Build Something
          <span className="text-primary"> Together</span>
        </h2>

        <p className="mt-6 text-muted text-lg leading-8">
          Have a project in mind? Contact our team today for reliable,
          professional and cost-effective business solutions.
        </p>

      </motion.div>

      {/* Content */}

      <div className="grid lg:grid-cols-2 gap-12 mt-20">

        {/* Form */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="bg-white rounded-[30px] shadow-2xl p-10"
        >

          <h3 className="text-3xl font-bold text-secondary mb-8">
            Send Us An Inquiry
          </h3>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:border-primary focus:ring-2 focus:ring-primary outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:border-primary focus:ring-2 focus:ring-primary outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:border-primary focus:ring-2 focus:ring-primary outline-none"
            />

            <input
              type="text"
              placeholder="Service Required"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:border-primary focus:ring-2 focus:ring-primary outline-none"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:border-primary focus:ring-2 focus:ring-primary outline-none"
            />

            <button
              className="
                w-full
                bg-primary
                hover:bg-primary-dark
                text-white
                py-4
                rounded-xl
                font-semibold
                flex
                justify-center
                items-center
                gap-3
                transition-all
                duration-300
              "
            >
              Send Inquiry

              <FaPaperPlane />

            </button>

          </form>

        </motion.div>

        {/* Contact Cards */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >

          {[
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              value: "+91 XXXXX XXXXX",
              color: "text-primary",
            },
            {
              icon: <FaEnvelope />,
              title: "Email",
              value: "info@sarangmultiservices.com",
              color: "text-primary",
            },
            {
              icon: <FaMapMarkerAlt />,
              title: "Office Address",
              value: "Add your office address here.",
              color: "text-primary",
            },
            {
              icon: <FaWhatsapp />,
              title: "WhatsApp",
              value: "+91 XXXXX XXXXX",
              color: "text-green-500",
            },
            {
              icon: <FaClock />,
              title: "Working Hours",
              value: "Mon - Sat | 9:00 AM - 6:00 PM",
              color: "text-primary",
            },
          ].map((item, index) => (

            <div
              key={index}
              className="
                group
                bg-white
                rounded-2xl
                shadow-lg
                p-6
                flex
                gap-5
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
              "
            >

              <div
                className={`
                  h-14
                  w-14
                  rounded-xl
                  bg-primary/10
                  flex
                  items-center
                  justify-center
                  text-2xl
                  ${item.color}
                `}
              >
                {item.icon}
              </div>

              <div>

                <h4 className="text-xl font-bold text-secondary">
                  {item.title}
                </h4>

                <p className="text-muted mt-2">
                  {item.value}
                </p>

              </div>

            </div>

          ))}

        </motion.div>

      </div>

      {/* Google Map */}

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="mt-20 rounded-[30px] overflow-hidden shadow-2xl"
      >

        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb="
          width="100%"
          height="450"
          loading="lazy"
          className="border-0"
        />

      </motion.div>

    </div>

  </section>
);
}