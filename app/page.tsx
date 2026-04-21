import Categories from "./components/Categories";
import Hero from "./components/Hero";
import CTA from "./components/CTA";
import WhyChooseUs from "./components/WhyChooseUs";


export default function Home() {
  return (
    <main>
      
      <Hero />
      <Categories />
      <WhyChooseUs />
      <CTA />
    </main>
  );
}