import { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaArrowUp,
} from "react-icons/fa";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  return (
    <>

      {/* WhatsApp */}

      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="
          fixed
          bottom-6
          right-6
          h-16
          w-16
          rounded-full
          bg-green-500
          text-white
          flex
          items-center
          justify-center
          text-3xl
          shadow-2xl
          hover:scale-110
          transition-all
          duration-300
          z-50
        "
      >
        <FaWhatsapp />
      </a>

      {/* Call */}

      <a
        href="tel:+919999999999"
        className="
          fixed
          bottom-28
          right-6
          h-16
          w-16
          rounded-full
          bg-primary
          text-white
          flex
          items-center
          justify-center
          text-2xl
          shadow-2xl
          hover:scale-110
          transition-all
          duration-300
          z-50
        "
      >
        <FaPhoneAlt />
      </a>

      {/* Scroll to Top */}

      {showTop && (
        <button
          onClick={scrollTop}
          className="
            fixed
            bottom-50
            right-6
            h-14
            w-14
            rounded-full
            bg-secondary
            text-white
            flex
            items-center
            justify-center
            shadow-xl
            hover:scale-110
            transition-all
            duration-300
            z-50
          "
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}