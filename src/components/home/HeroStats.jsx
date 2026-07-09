import { COMPANY } from "../../constants/company";

const stats = [
  {
    number: COMPANY.experience,
    text: "Years Experience",
  },
  {
    number: COMPANY.projects,
    text: "Projects Completed",
  },
  {
    number: COMPANY.clients,
    text: "Happy Clients",
  },
  {
    number: COMPANY.support,
    text: "Support",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
      {stats.map((item) => (
        <div
          key={item.text}
          className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300"
        >
          <h2 className="text-4xl font-bold text-orange-600">
            {item.number}
          </h2>

          <p className="mt-2 text-gray-600">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}