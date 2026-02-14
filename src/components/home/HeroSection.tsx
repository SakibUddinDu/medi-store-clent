import { ArrowRight, Shield, Truck, Clock } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
      
      {/* Animated Background Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float -z-10" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float animation-delay-500 -z-10" />

      <div className="section-container py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
                Trusted by 50,000+ Customers
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in animation-delay-100">
              Your Health, <br />
              <span className="gradient-text">Our Priority</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg animate-fade-in animation-delay-200">
              Get quality medicines delivered to your doorstep. Browse thousands of products from trusted brands with fast, reliable delivery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in animation-delay-300">
              <a href="/shop" className="btn-primary flex items-center justify-center gap-2">
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/categories" className="btn-secondary flex items-center justify-center">
                Browse Categories
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in animation-delay-400">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">100% Genuine</p>
                  <p className="text-xs text-muted-foreground">Verified Products</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">Orders $50+</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">24/7 Support</p>
                  <p className="text-xs text-muted-foreground">Always Here</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 animate-fade-in-right animation-delay-200">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-elegant-lg bg-gradient-to-br from-primary/20 to-accent/20 aspect-square max-w-lg mx-auto">
                {/* <img
                  src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&fit=crop"
                  alt="Medical supplies and medicines"
                  className="w-full h-full object-cover"
                /> */}
                
                {/* Floating Cards */}
                <div className="absolute -left-6 top-1/4 glass rounded-2xl p-4 shadow-lg animate-float hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">Fast Delivery</p>
                      <p className="text-xs text-muted-foreground">Within 24 hours</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-6 bottom-1/4 glass rounded-2xl p-4 shadow-lg animate-float animation-delay-300 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">Verified</p>
                      <p className="text-xs text-muted-foreground">FDA Approved</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
