const stats = [
  {
    number: "15+",
    title: "Years Experience",
  },
  {
    number: "250+",
    title: "Projects Completed",
  },
  {
    number: "500+",
    title: "Happy Clients",
  },
  {
    number: "24×7",
    title: "Support",
  },
];

export default function Stats() {
  return (
    <section className="bg-stone-800 py-20 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((item) => (
            <div key={item.title}>
              <h2 className="text-6xl font-bold text-orange-400">
                {item.number}
              </h2>

              <p className="mt-4 text-xl">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}