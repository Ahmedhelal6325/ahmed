import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: number;
  category: string;
  specs: string;
  inStock: boolean;
  image?: string;
}

const ProductCard = ({ name, price, category, specs, inStock, image }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-elevated">
      <div className="aspect-square overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-muted to-muted-foreground/10 transition-transform group-hover:scale-105" />
        )}
      </div>
      <CardContent className="p-4">
        <Badge variant="secondary" className="mb-2">
          {category}
        </Badge>
        <h3 className="mb-2 font-semibold line-clamp-2">{name}</h3>
        <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{specs}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary">${price.toLocaleString()}</span>
          {inStock ? (
            <span className="text-sm text-green-600">In Stock</span>
          ) : (
            <span className="text-sm text-destructive">Out of Stock</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full gap-2" disabled={!inStock}>
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
