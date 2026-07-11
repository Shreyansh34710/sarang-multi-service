import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">

      <div className="text-center">

        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            h-28
            w-28
            rounded-full
            bg-primary
            text-white
            flex
            items-center
            justify-center
            text-5xl
            font-bold
            mx-auto
            shadow-2xl
          "
        >
          SMS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-3xl font-bold text-secondary"
        >
          Sarang Multi Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-600 mt-3"
        >
          Building Trust. Delivering Excellence.
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "220px" }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="
            h-1
            bg-primary
            rounded-full
            mt-10
            mx-auto
          "
        />

      </div>

    </div>
  );
}