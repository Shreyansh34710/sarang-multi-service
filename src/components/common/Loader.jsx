import { motion } from "framer-motion";
import SMSLogo from "../../assets/logo/SMSLogo.png";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">

      <div className="text-center">

        {/* Logo */}

        <motion.div
          initial={{
            scale: 0.6,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            h-40
            w-40
            rounded-full
            bg-white
            shadow-2xl
            border-4
            border-primary/20
            flex
            items-center
            justify-center
            mx-auto
            overflow-hidden
          "
        >

          <img
            src={SMSLogo}
            alt="Sarang Multi Services"
            className="w-32 h-32 object-contain"
          />

        </motion.div>

        {/* Company Name */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.4,
          }}
          className="mt-8 text-3xl font-bold text-secondary"
        >

          Sarang Multi Services

        </motion.h2>

        {/* Tagline */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.7,
          }}
          className="text-gray-600 mt-3 text-lg"
        >

          Building Trust. Delivering Excellence.

        </motion.p>

        {/* Loading Text */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1,
          }}
          className="
            mt-6
            uppercase
            tracking-[5px]
            text-primary
            font-semibold
          "
        >

          Loading...

        </motion.p>

        {/* Animated Progress Bar */}

        <div
          className="
            w-64
            h-2
            bg-gray-200
            rounded-full
            overflow-hidden
            mx-auto
            mt-10
          "
        >

          <motion.div
            initial={{
              x: "-100%",
            }}
            animate={{
              x: "250%",
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              w-24
              h-full
              bg-primary
              rounded-full
            "
          />

        </div>

      </div>

    </div>
  );
}