import Hero from "../components/home/Hero";
import About from "../components/home/About";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Services from "../components/home/Services";
import Testimonials from "../components/home/Testimonials";
import Contact from "../components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}