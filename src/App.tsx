import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import ScrollStory from "./components/ScrollStory";
import SizeSelector from "./components/SizeSelector";
import Extras from "./components/Extras";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <ScrollStory />
      <ProductShowcase />
      <SizeSelector />
      <Extras />
      <Footer />
    </main>
  );
}

export default App;
