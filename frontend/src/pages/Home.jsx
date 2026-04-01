import Hero from "../components/home/Hero";
import ProductGrid from "../components/home/ProductGrid";
import ServicesPreview from "../components/home/ServicePreview";

function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview/>
      <ProductGrid/>
    </>
  );
}

export default Home;