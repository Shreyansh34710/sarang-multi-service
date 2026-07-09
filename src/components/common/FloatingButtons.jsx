import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons() {
  return (
    <>
      {/* Call Button */}
      <a
        href="tel:+918868803808"
        className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full bg-orange-600 hover:bg-orange-700 shadow-xl flex items-center justify-center text-white text-xl transition duration-300"
        aria-label="Call Us"
      >
        <FaPhoneAlt />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918868803808"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-xl flex items-center justify-center text-white text-2xl transition duration-300"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}