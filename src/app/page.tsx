import { Hero } from "@/components/Hero/Hero";
import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Differentials } from "@/components/Differentials/Differentials";
import { Footer } from "@/components/Footer/Footer";
import { Services } from "@/components/Services/Services";
import { Testimonials } from "@/components/Testimonials/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Differentials />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
