import { ArrowLeft, CreditCard, Truck, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const orderItems = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    quantity: 2,
    price: 8.99,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    name: "Vitamin D3 1000IU",
    quantity: 1,
    price: 15.99,
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop",
  },
];

const Checkout = () => {
  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Cart
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Checkout
            </h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <div className="card-elegant p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">
                    Shipping Address
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      className="input-elegant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      className="input-elegant"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="input-elegant"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="input-elegant"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      placeholder="123 Main Street"
                      className="input-elegant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      placeholder="New York"
                      className="input-elegant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      placeholder="NY"
                      className="input-elegant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input
                      id="zip"
                      placeholder="10001"
                      className="input-elegant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      placeholder="United States"
                      className="input-elegant"
                    />
                  </div>
                </div>

                {/* Save Address Checkbox */}
                <label className="flex items-center gap-3 mt-6 cursor-pointer group">
                  <div className="w-5 h-5 rounded border-2 border-border group-hover:border-primary transition-colors flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary opacity-0 group-hover:opacity-50 transition-opacity" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Save this address for future orders
                  </span>
                </label>
              </div>

              {/* Payment Method */}
              <div
                className="card-elegant p-6 animate-fade-in"
                style={{ animationDelay: "100ms" }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">
                    Payment Method
                  </h2>
                </div>

                {/* Payment Options */}
                <div className="space-y-3">
                  {/* Cash on Delivery */}
                  <label className="flex items-center gap-4 p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                    <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        Cash on Delivery
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Pay when you receive your order
                      </p>
                    </div>
                    <span className="text-2xl">💵</span>
                  </label>

                  {/* Credit Card - Disabled */}
                  <label className="flex items-center gap-4 p-4 rounded-xl border border-border cursor-pointer hover:border-primary/50 transition-colors opacity-60">
                    <div className="w-5 h-5 rounded-full border-2 border-border" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        Credit / Debit Card
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Coming soon
                      </p>
                    </div>
                    <span className="text-2xl">💳</span>
                  </label>
                </div>
              </div>

              {/* Order Notes */}
              <div
                className="card-elegant p-6 animate-fade-in"
                style={{ animationDelay: "200ms" }}
              >
                <h2 className="text-xl font-bold text-foreground mb-4">
                  Order Notes (Optional)
                </h2>
                <textarea
                  placeholder="Add any special instructions for your order..."
                  className="w-full h-24 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div
                className="card-elegant p-6 sticky top-24 animate-fade-in"
                style={{ animationDelay: "150ms" }}
              >
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Order Summary
                </h2>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {orderItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                        {/* <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        /> */}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-3 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-primary font-medium">Free</span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between text-lg font-bold text-foreground">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Link href="/orders/1">
                  <Button className="w-full gradient-primary text-lg py-6">
                    Place Order
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>Your data is secure & encrypted</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Truck className="w-4 h-4 text-primary" />
                    <span>Free delivery on orders over $50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
