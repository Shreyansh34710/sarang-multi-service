import {
  FaQuoteLeft,
  FaStar,
  FaUniversity,
  FaBuilding,
  FaSchool,
  FaHospital,
} from "react-icons/fa";

const testimonials = [
  {
    name: "Government Department",
    role: "Public Sector Client",
    review:
      "Sarang Multi Services completed our procurement and project work on schedule with excellent professionalism and transparent communication throughout the process.",
  },
  {
    name: "School Administration",
    role: "Educational Institution",
    review:
      "Their educational tour planning was extremely well organized. Students, teachers, and parents appreciated the safety, planning, and execution.",
  },
  {
    name: "Corporate Client",
    role: "Private Organization",
    review:
      "Professional team with timely delivery and quality service. We highly recommend Sarang Multi Services for business solutions.",
  },
];

const clients = [
  {
    icon: FaUniversity,
    title: "Government Departments",
  },
  {
    icon: FaSchool,
    title: "Schools & Colleges",
  },
  {
    icon: FaBuilding,
    title: "Corporate Offices",
  },
  {
    icon: FaHospital,
    title: "Hospitals & Institutions",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="text-orange-600 uppercase tracking-widest font-semibold">
            Trusted By Clients
          </span>

          <h2 className="text-5xl font-bold mt-4 text-stone-800">
            What Our Clients Say
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
            Our commitment to quality, transparency, and timely delivery has
            earned the trust of government organizations, educational
            institutions, and private businesses across India.
          </p>

        </div>

        {/* Testimonials */}

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-stone-100 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition"
            >

              <FaQuoteLeft className="text-5xl text-orange-500 mb-6" />

              <p className="text-gray-700 leading-8 italic">
                "{item.review}"
              </p>

              <div className="flex gap-1 mt-6 text-yellow-500">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <div className="mt-8">

                <h3 className="font-bold text-xl text-stone-800">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.role}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Trusted Clients */}

        <div className="mt-24">

          <h2 className="text-center text-4xl font-bold text-stone-800">
            Organizations We Serve
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

            {clients.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-orange-50 rounded-3xl p-10 text-center hover:bg-orange-600 hover:text-white transition duration-300"
                >
                  <Icon className="text-6xl mx-auto mb-6" />

                  <h3 className="font-bold text-xl">
                    {item.title}
                  </h3>

                </div>
              );
            })}

          </div>

        </div>

        {/* Trust Banner */}

        <div className="mt-24 bg-stone-900 rounded-3xl p-14 text-center text-white">

          <h2 className="text-4xl font-bold">
            Trusted Business Partner for Government & Private Organizations
          </h2>

          <p className="mt-6 max-w-4xl mx-auto text-gray-300 leading-8">
            From infrastructure development and educational tours to GeM
            procurement, taxation services, transportation, manpower,
            electronics, and office supplies, Sarang Multi Services is
            committed to delivering reliable and professional solutions across
            India.
          </p>

        </div>

      </div>
    </section>
  );
}