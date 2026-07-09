import AboutSection from "../components/home/About";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function About() {
  return (
    <div data-aos="fade-up">
      {/* Page Header */}
      <section className="bg-stone-900 text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">About Us</h1>

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto">
            Sarang Multi Services is a trusted multi-service company providing
            construction, educational tours, transportation, GeM procurement,
            GST consultancy, office supplies, manpower, and engineering
            solutions for government departments, educational institutions, and
            private organizations across India.
          </p>
        </div>
      </section>

      {/* Existing About Component */}
      <AboutSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <div className="bg-orange-50 p-8 rounded-3xl shadow">
            <h2 className="text-3xl font-bold text-orange-600 mb-4">
              Our Mission
            </h2>

            <p className="text-gray-700 leading-8">
              To deliver high-quality, cost-effective, and reliable services
              while maintaining complete transparency and customer
              satisfaction. We aim to become one of India's most trusted
              government contracting and business solution companies.
            </p>
          </div>

          <div className="bg-stone-100 p-8 rounded-3xl shadow">
            <h2 className="text-3xl font-bold text-orange-600 mb-4">
              Our Vision
            </h2>

            <p className="text-gray-700 leading-8">
              To build long-term relationships with clients through innovation,
              quality, integrity, and timely execution of every project while
              contributing to the nation's development.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}