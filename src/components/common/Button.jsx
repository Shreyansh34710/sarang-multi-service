import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
}) {

  const classes =

    variant === "outline"

      ? "px-8 py-4 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white transition"

      : "px-8 py-4 rounded-xl bg-primary hover:bg-primary-dark text-white shadow-xl hover:scale-105 transition";

  if (to)
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );

  if (href)
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}