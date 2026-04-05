
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, ChevronRight } from "lucide-react";
import Link from "next/link";
import MedicineCard from "@/components/shared/MedicineCard";
import { getShopMedicineById } from "@/services/medicine.service";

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
    "id": "9f298429-edbf-474c-8fb1-55f1284e2686",
    "name": "Cetirizine 10mg",
    "description": "Relief from allergic symptoms like sneezing and itching",
    "price": "8.5",
    "stock": 300,
    "manufacturer": "AllerCare Pharma",
    "imageUrl": "https://res.cloudinary.com/dzweq8hvi/image/upload/v1771336528/medicines/jjyslvtlc99cq6soovjn.avif",
    "categoryId": "b9069f1f-7344-467b-8eee-bd5ea46eef3f",
    "sellerId": "kqxpNNK4YFLX7dlyicrIYrXYX4BnJShu",
    "createdAt": "2026-02-17T13:55:29.190Z",
    "updatedAt": "2026-02-17T13:55:29.190Z"
  },
  {
    "id": "dfeee9f9-8496-455a-95db-a1660a3754c8",
    "name": "Calcium + Vitamin D3",
    "description": "Supports bone strength and density",
    "price": "14",
    "stock": 220,
    "manufacturer": "BoneStrong Labs",
    "imageUrl": "https://res.cloudinary.com/dzweq8hvi/image/upload/v1771336528/medicines/n7wc1vdlxeadzld1b8xs.avif",
    "categoryId": "7acf7f22-b4f8-4660-93a7-061ba6633809",
    "sellerId": "kqxpNNK4YFLX7dlyicrIYrXYX4BnJShu",
    "createdAt": "2026-02-17T13:55:29.207Z",
    "updatedAt": "2026-02-17T13:55:29.207Z"
  },
  {
    "id": "efcd4c62-58fd-4697-93f9-62e53fae30d5",
    "name": "Pantoprazole 40mg",
    "description": "Reduces stomach acid and relieves acidity",
    "price": "18",
    "stock": 180,
    "manufacturer": "GastroMed",
    "imageUrl": "https://res.cloudinary.com/dzweq8hvi/image/upload/v1771336528/medicines/mxhkspgn8bis2fhntb1y.avif",
    "categoryId": "e132dc7b-5f89-4246-bf68-384c9fc95aa1",
    "sellerId": "kqxpNNK4YFLX7dlyicrIYrXYX4BnJShu",
    "createdAt": "2026-02-17T13:55:29.214Z",
    "updatedAt": "2026-02-17T13:55:29.214Z"
  },
  {
    "id": "050f75bc-8c43-49e9-a3f6-9532b325f854",
    "name": "Paracetamol 500mg",
    "description": "Effective for fever and mild pain relief",
    "price": "10",
    "stock": 400,
    "manufacturer": "FeverCare Pharma",
    "imageUrl": "https://res.cloudinary.com/dzweq8hvi/image/upload/v1771336527/medicines/jfyelvgjpffbjt40deer.avif",
    "categoryId": "6094bf9d-9a45-4054-b3e0-97a6bafbc5cd",
    "sellerId": "kqxpNNK4YFLX7dlyicrIYrXYX4BnJShu",
    "createdAt": "2026-02-17T13:55:29.218Z",
    "updatedAt": "2026-02-17T13:55:29.218Z"
  },
];

const MedicineDetails = async({params}) => {
  const { id } = await params;
  const product= await getShopMedicineById(id);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4">
          <div className="section-container">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{product.name}</span>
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
                  src={product.imageUrl}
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
                {/* {productImages.map((img, index) => ( */}
                  <button
                    // key={index}
                    // onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 
                     
                    `}
                  >
                    <img
                      src={product.imageUrl}
                      alt="Thumbnail 1"
                      className="w-full h-full object-cover"
                    />
                  </button>
                {/* ))} */}
              </div>
            </div>

            {/* Product Info */}
            <div className="animate-fade-in-right">
              {/* Category */}
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                {product.category}
              </span>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-2">
                {product.name}
              </h1>

              {/* Manufacturer */}
              <p className="text-muted-foreground mb-4">
                By <span className="text-primary font-medium">{product.manufacturer}</span>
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
                <span className="text-foreground font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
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
                    // onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">0</span>
                  <button
                    // onClick={() => setQuantity(quantity + 1)}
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
                   {product.description}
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
                  <MedicineCard key={product.id} {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
    </div>
  );
};

export default MedicineDetails;
