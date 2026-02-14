import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MedicineCard from "@/components/shared/MedicineCard";
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, ChevronRight } from "lucide-react";
import { useState } from "react";

const productImages = [
  "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=600&fit=crop",
];

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "2 days ago",
    comment: "Excellent quality medicine! Fast delivery and well packaged. Will definitely order again.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 4,
    date: "1 week ago",
    comment: "Good product, exactly as described. The customer service was very helpful too.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Emily Davis",
    rating: 5,
    date: "2 weeks ago",
    comment: "Been using this for months now. Great value for money and always works well.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

const relatedProducts = [
  {
    id: "2",
    name: "Vitamin D3 1000 IU Softgels",
    manufacturer: "NutriVit",
    price: 15.49,
    rating: 4.9,
    reviewCount: 456,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
    category: "Vitamins",
    inStock: true,
  },
  {
    id: "3",
    name: "Omega-3 Fish Oil Capsules",
    manufacturer: "OceanHealth",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.7,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop",
    category: "Heart Health",
    inStock: true,
  },
  {
    id: "4",
    name: "Multivitamin Daily Formula",
    manufacturer: "VitaCore",
    price: 19.99,
    rating: 4.6,
    reviewCount: 312,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
    category: "Vitamins",
    inStock: true,
  },
  {
    id: "6",
    name: "Probiotic 50 Billion CFU",
    manufacturer: "GutHealth Pro",
    price: 32.99,
    rating: 4.8,
    reviewCount: 278,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    category: "Digestive Health",
    inStock: true,
  },
];

const MedicineDetails = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4">
          <div className="section-container">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
              <ChevronRight className="w-4 h-4" />
              <a href="/shop" className="hover:text-primary transition-colors">Shop</a>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Paracetamol 500mg</span>
            </nav>
          </div>
        </div>

        {/* Product Details */}
        <section className="section-container py-8 lg:py-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="animate-fade-in-left">
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 mb-4 group">
                <img
                  src={productImages[selectedImage]}
                  alt="Product"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Discount Badge */}
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-sm font-semibold gradient-primary text-primary-foreground">
                  -30% OFF
                </span>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-primary'
                        : 'border-transparent hover:border-border'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="animate-fade-in-right">
              {/* Category */}
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Pain Relief
              </span>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-2">
                Paracetamol 500mg Tablets
              </h1>

              {/* Manufacturer */}
              <p className="text-muted-foreground mb-4">
                By <span className="text-primary font-medium">HealthCare Plus</span>
              </p>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4 ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-foreground font-medium">4.8</span>
                <span className="text-muted-foreground">(234 reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-foreground">$8.99</span>
                <span className="text-xl text-muted-foreground line-through">$12.99</span>
                <span className="px-2 py-1 rounded-md bg-accent/20 text-accent text-sm font-medium">
                  Save $4.00
                </span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                Effective pain relief for headaches, toothaches, and fever. Each tablet contains 500mg of paracetamol. Suitable for adults and children over 12 years.
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
                <span className="text-accent font-medium">In Stock</span>
                <span className="text-muted-foreground">• 150 units available</span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-6 mb-6">
                <span className="text-sm font-medium text-foreground">Quantity:</span>
                <div className="flex items-center gap-3 p-1 rounded-xl border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="btn-secondary flex items-center justify-center gap-2 px-6">
                  <Heart className="w-5 h-5" />
                  Wishlist
                </button>
                <button className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-all duration-300">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-secondary/30">
                <div className="text-center">
                  <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">100% Genuine</p>
                </div>
                <div className="text-center">
                  <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Free Delivery</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Easy Returns</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Description & Reviews Tabs */}
        <section className="bg-secondary/30 py-12">
          <div className="section-container">
            {/* Tabs */}
            <div className="flex gap-8 border-b border-border mb-8">
              <button className="pb-4 px-2 font-medium text-primary border-b-2 border-primary">
                Description
              </button>
              <button className="pb-4 px-2 font-medium text-muted-foreground hover:text-foreground transition-colors border-b-2 border-transparent">
                Reviews (234)
              </button>
              <button className="pb-4 px-2 font-medium text-muted-foreground hover:text-foreground transition-colors border-b-2 border-transparent">
                Shipping Info
              </button>
            </div>

            {/* Tab Content */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Description */}
              <div className="animate-fade-in">
                <h3 className="text-xl font-semibold text-foreground mb-4">Product Description</h3>
                <div className="prose text-muted-foreground space-y-4">
                  <p>
                    Paracetamol 500mg Tablets provide effective relief from mild to moderate pain and fever. Each tablet contains 500mg of paracetamol (acetaminophen), a trusted active ingredient used worldwide.
                  </p>
                  <h4 className="text-foreground font-medium mt-6 mb-2">Key Benefits:</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Fast-acting pain relief</li>
                    <li>Reduces fever effectively</li>
                    <li>Suitable for adults and children over 12</li>
                    <li>Well-tolerated formula</li>
                    <li>Can be taken with or without food</li>
                  </ul>
                  <h4 className="text-foreground font-medium mt-6 mb-2">Dosage:</h4>
                  <p>
                    Adults and children over 12 years: Take 1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours.
                  </p>
                </div>
              </div>

              {/* Reviews */}
              <div className="animate-fade-in animation-delay-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-foreground">Customer Reviews</h3>
                  <button className="text-primary text-sm font-medium hover:underline">
                    Write a Review
                  </button>
                </div>
                
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div
                      key={review.id}
                      className="card-elegant p-5 animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-foreground">{review.name}</h4>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-muted-foreground/30'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-muted-foreground text-sm">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-12 lg:py-16">
          <div className="section-container">
            <h2 className="text-2xl font-display font-bold text-foreground mb-8 animate-fade-in">
              Related Products
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <MedicineCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default MedicineDetails;
