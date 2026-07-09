import { Link } from "react-router-dom";
import { FaHome, FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-stone-100 px-6">
      <div className="max-w-2xl text-center">

        <h1 className="text-[140px] font-extrabold text-orange-600 leading-none">
          404
        </h1>

        <h2 className="text-5xl font-bold text-stone-800 mt-4">
          Page Not Found
        </h2>

        <p className="mt-6 text-gray-600 text-lg leading-8">
          Sorry, the page you're looking for doesn't exist or may have been
          moved. You can return to the homepage or explore our services.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-10">

          <Link
            to="/"
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition"
          >
            <FaHome />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition"
          >
            <FaArrowLeft />
            Go Back
          </button>

        </div>

        <div className="mt-16 bg-white rounded-3xl shadow-lg p-8">

          <h3 className="text-2xl font-bold text-stone-800 mb-4">
            Need Assistance?
          </h3>

          <p className="text-gray-600 leading-8">
            If you're looking for information about our construction,
            educational tours, GeM procurement, GST services, manpower,
            transportation, office supplies, or engineering solutions,
            please contact us directly.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-8 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Contact Us
          </Link>

        </div>

      </div>
    </section>
  );
}