import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  href,
  onClick,
  className = "",
}) {
  const styles =
    "inline-block px-6 py-3 rounded-xl bg-stone-800 text-white font-semibold hover:bg-stone-900 transition duration-300 shadow-md";

  if (to) {
    return (
      <Link to={to} className={`${styles} ${className}`}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={`${styles} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${styles} ${className}`}
    >
      {children}
    </button>
  );
}