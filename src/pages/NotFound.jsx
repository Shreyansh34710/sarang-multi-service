import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHome, FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-white flex items-center">

      <div className="max-w-7xl w-11/12 mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="uppercase tracking-[5px] text-primary font-semibold">

              Error 404

            </span>

            <h1 className="text-7xl md:text-8xl font-black text-secondary mt-6">

              Page
              <br />
              Not Found

            </h1>

            <p className="mt-8 text-gray-600 text-lg leading-9 max-w-xl">

              Sorry, the page you're looking for doesn't exist,
              has been moved, or the URL is incorrect.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/"
                className="
                  bg-primary
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  flex
                  items-center
                  gap-3
                  hover:bg-primary-dark
                  transition-all
                "
              >
                <FaHome />

                Back Home
              </Link>

              <button
                onClick={() => window.history.back()}
                className="
                  border-2
                  border-primary
                  text-primary
                  px-8
                  py-4
                  rounded-xl
                  flex
                  items-center
                  gap-3
                  hover:bg-primary
                  hover:text-white
                  transition-all
                "
              >
                <FaArrowLeft />

                Go Back
              </button>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >

            <div className="relative">

              <div
                className="
                  h-80
                  w-80
                  rounded-full
                  bg-primary/10
                  flex
                  items-center
                  justify-center
                "
              >

                <h2 className="text-[140px] font-black text-primary">

                  404

                </h2>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}