import Navbar from "@/components/Navbar";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";

const Workstations = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Workstations</h1>
          <p className="text-muted-foreground">
            High-performance workstations for demanding tasks
          </p>
        </div>
        <FeaturedProducts />
      </div>
      <Footer />
    </div>
  );
};

export default Workstations;
