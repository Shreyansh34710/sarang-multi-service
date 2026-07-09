export default function FeatureCard({ icon, title, text }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="text-4xl mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-600 leading-7">
        {text}
      </p>
    </div>
  );
}