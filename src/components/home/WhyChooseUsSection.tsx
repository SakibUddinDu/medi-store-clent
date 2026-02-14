import { Shield, Truck, Clock, CreditCard, Award, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "100% Genuine Products",
    description: "All medicines are sourced directly from authorized manufacturers and verified for authenticity.",
  },
  {
    icon: Truck,
    title: "Fast & Free Delivery",
    description: "Free delivery on orders above $50. Express shipping available for urgent needs.",
  },
  {
    icon: Clock,
    title: "24/7 Customer Support",
    description: "Our pharmacists and support team are available round the clock to assist you.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-grade security. Cash on delivery available.",
  },
  {
    icon: Award,
    title: "Licensed Pharmacy",
    description: "We are a licensed pharmacy following all regulatory standards and guidelines.",
  },
  {
    icon: HeartHandshake,
    title: "Easy Returns",
    description: "Hassle-free returns within 7 days if you're not satisfied with your order.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why MediStore?
          </span>
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-4">
            Why Choose Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We&apos;re committed to providing you with the best healthcare experience with quality products and exceptional service.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card-elegant p-6 lg:p-8 text-center group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                <feature.icon className="w-7 h-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 lg:mt-20 animate-fade-in animation-delay-500">
          <div className="card-elegant p-8 lg:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "10K+", label: "Products Available" },
                { value: "500+", label: "Trusted Brands" },
                { value: "99%", label: "Positive Reviews" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center"
                  style={{ animationDelay: `${600 + index * 100}ms` }}
                >
                  <p className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm lg:text-base">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
