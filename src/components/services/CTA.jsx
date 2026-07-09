import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-20 bg-orange-600 text-white">

      <div className="container mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold">

          Need This Service?

        </h2>

        <p className="mt-5 text-lg">

          Contact Sarang Multi Services today for a free consultation.

        </p>

        <Link
          to="/contact"
          className="inline-block mt-8 bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100"
        >
          Contact Us
        </Link>

      </div>

    </section>
  );
}