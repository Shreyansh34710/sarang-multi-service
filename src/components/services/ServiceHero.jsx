export default function ServiceHero({ service }) {
  return (
    <section
      className="relative h-[450px] bg-cover bg-center"
      style={{
        backgroundImage: `url(${service.image})`,
      }}
    >
      <div className="absolute inset-0 bg-black/60">

        <div className="container mx-auto px-6 h-full flex flex-col justify-center">

          <h1 className="text-6xl font-bold text-white">

            {service.title}

          </h1>

          <p className="text-xl text-gray-200 mt-6 max-w-2xl">

            {service.short}

          </p>

        </div>

      </div>
    </section>
  );
}