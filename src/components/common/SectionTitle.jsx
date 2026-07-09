export default function SectionTitle({
  subtitle,
  title,
  description,
  center = true,
}) {
  return (
    <div
      className={`mb-16 ${
        center ? "text-center mx-auto max-w-3xl" : ""
      }`}
    >
      {subtitle && (
        <span className="text-orange-600 uppercase tracking-widest font-semibold">
          {subtitle}
        </span>
      )}

      {title && (
        <h2 className="text-5xl font-bold text-stone-800 mt-4 leading-tight">
          {title}
        </h2>
      )}

      {description && (
        <p className="mt-6 text-gray-600 leading-8 text-lg">
          {description}
        </p>
      )}
    </div>
  );
}