import { Star, ShoppingCart, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface MedicineCardProps {
  id: string;
  name: string;
  manufacturer: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  category: string;
  stock: number;
}

const MedicineCard = ({
  id,
  name,
  manufacturer,
  price,
  originalPrice,
  rating,
  reviewCount,
  imageUrl,
  category,
  stock,
}: MedicineCardProps) => {
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;
  
  return (
    <Link href={`/shop/${id}`}>
      <div className="group card-elegant overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold gradient-primary text-primary-foreground animate-scale-in">
                -{discount}%
              </span>
            )}
            {stock <= 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-destructive text-destructive-foreground">
                Out of Stock
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-primary-foreground transform translate-y-2 group-hover:translate-y-0">
            <Heart className="w-4 h-4" />
          </button>

          {/* Quick Add Button */}
          <button
            className={`absolute bottom-3 left-3 right-3 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${
              stock > 0
                ? "gradient-primary text-primary-foreground hover:shadow-lg"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
            disabled={stock <= 0}
          >
            <ShoppingCart className="w-4 h-4" />
            {stock > 0 ? "Add to Cart" : "Notify Me"}
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            {category}
          </span>

          {/* Name */}
          <h3 className="font-semibold text-foreground mt-1.5 mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>

          {/* Manufacturer */}
          <p className="text-sm text-muted-foreground mb-3">{manufacturer}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(rating)
                      ? "text-amber-400 fill-amber-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            {/* <span className="text-lg font-bold text-foreground">
            ${price.toFixed(2)}
          </span> */}
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MedicineCard;
