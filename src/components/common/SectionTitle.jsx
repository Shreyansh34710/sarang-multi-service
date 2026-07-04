export default function SectionTitle({
  title,
  subtitle,
  center = true,
}) {
  return (
    <div className={`${center ? "text-center" : ""} mb-14`}>
      <h2 className="text-4xl font-bold text-stone-800">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-600 mt-4 max-w-3xl mx-auto leading-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}