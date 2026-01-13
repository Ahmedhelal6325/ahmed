import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
  const products = [
    {
      name: "Dell PowerEdge R750 Server",
      price: 4999,
      category: "Servers",
      specs: "Intel Xeon Gold, 128GB RAM, 2TB NVMe SSD",
      inStock: true,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    },
    {
      name: "HP Z8 G5 Workstation",
      price: 8999,
      category: "Workstations",
      specs: "Intel Xeon W9-3495X, 256GB RAM, RTX A6000",
      inStock: true,
      image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800&q=80",
    },
    {
      name: "Lenovo ThinkStation P620",
      price: 5499,
      category: "Workstations",
      specs: "AMD Threadripper PRO, 128GB RAM, RTX A5000",
      inStock: false,
      image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&q=80",
    },
    {
      name: "Cisco UCS C240 M6 Rack Server",
      price: 6799,
      category: "Servers",
      specs: "Dual Xeon Gold, 512GB RAM, 8TB Storage",
      inStock: true,
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    },
    {
      name: "Dell Precision 7920 Tower",
      price: 7299,
      category: "Workstations",
      specs: "Dual Xeon Gold, 192GB RAM, Quadro RTX 8000",
      inStock: true,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&q=80",
    },
    {
      name: "Supermicro SuperServer 2U",
      price: 5299,
      category: "Servers",
      specs: "AMD EPYC 7763, 256GB RAM, 4TB NVMe",
      inStock: true,
      image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80",
    },
    {
      name: "HP Z4 G4 Workstation",
      price: 3999,
      category: "Workstations",
      specs: "Intel Xeon W-2295, 64GB RAM, RTX A4000",
      inStock: true,
      image: "https://images.unsplash.com/photo-1593640495151-484b98c7f3b1?w=800&q=80",
    },
    {
      name: "IBM Power System S922",
      price: 12999,
      category: "Servers",
      specs: "POWER9, 512GB RAM, Enterprise Storage",
      inStock: false,
      image: "https://images.unsplash.com/photo-1600267185393-e158a98703de?w=800&q=80",
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Featured Products</h2>
          <p className="text-lg text-muted-foreground">
            High-performance computing solutions for enterprise workloads
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
