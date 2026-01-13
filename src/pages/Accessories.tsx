import Navbar from "@/components/Navbar";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";

const Accessories = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Accessories</h1>
          <p className="text-muted-foreground">
            Essential accessories and peripherals for your setup
          </p>
        </div>
        <FeaturedProducts />
      </div>
      <Footer />
    </div>
  );
};

export default Accessories;
