import { Link } from "react-router-dom";
import { ArrowLeft, Package, Truck, CheckCircle, MapPin, Phone, Mail, Download } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import OrderStatusBadge from "@/components/shared/OrderStatusBadge";

const orderData = {
  id: "ORD-2024-001",
  date: "Jan 15, 2024",
  status: "shipped" as const,
  items: [
    {
      id: "1",
      name: "Paracetamol 500mg",
      manufacturer: "HealthCare Pharma",
      quantity: 2,
      price: 8.99,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
    },
    {
      id: "2",
      name: "Vitamin D3 1000IU",
      manufacturer: "VitaLife Labs",
      quantity: 1,
      price: 15.99,
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop",
    },
    {
      id: "3",
      name: "Omega-3 Fish Oil",
      manufacturer: "NutraWell",
      quantity: 1,
      price: 24.99,
      image: "https://images.unsplash.com/photo-1559757175-7cb036e0e82a?w=100&h=100&fit=crop",
    },
  ],
  shipping: {
    name: "John Doe",
    address: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
    phone: "+1 (555) 123-4567",
    email: "john@example.com",
  },
  tracking: {
    number: "TRK-9876543210",
    carrier: "FedEx",
  },
};

const trackingSteps = [
  { label: "Order Placed", date: "Jan 15, 2024 - 10:30 AM", completed: true },
  { label: "Processing", date: "Jan 15, 2024 - 2:15 PM", completed: true },
  { label: "Shipped", date: "Jan 16, 2024 - 9:00 AM", completed: true },
  { label: "Delivered", date: "Expected: Jan 18, 2024", completed: false },
];

const OrderDetails = () => {
  const subtotal = orderData.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Orders
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Order {orderData.id}
                </h1>
                <p className="text-muted-foreground mt-1">
                  Placed on {orderData.date}
                </p>
              </div>
              <OrderStatusBadge status={orderData.status} />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Tracking */}
              <div className="card-elegant p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      Order Tracking
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Tracking: {orderData.tracking.number}
                    </p>
                  </div>
                </div>

                {/* Tracking Timeline */}
                <div className="relative">
                  {trackingSteps.map((step, index) => (
                    <div key={index} className="flex gap-4 pb-8 last:pb-0">
                      {/* Line */}
                      <div className="flex flex-col items-center">
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            step.completed 
                              ? 'gradient-primary' 
                              : 'bg-secondary border-2 border-border'
                          }`}
                        >
                          {step.completed ? (
                            <CheckCircle className="w-4 h-4 text-primary-foreground" />
                          ) : (
                            <Package className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                        {index < trackingSteps.length - 1 && (
                          <div 
                            className={`w-0.5 flex-1 mt-2 ${
                              step.completed ? 'bg-primary' : 'bg-border'
                            }`} 
                          />
                        )}
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0 pt-1">
                        <p className={`font-medium ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {step.label}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {step.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Items */}
              <div className="card-elegant p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Order Items
                </h2>

                <div className="space-y-4">
                  {orderData.items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-secondary/20">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                        {/* <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        /> */}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground truncate">
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.manufacturer}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Qty: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <p className="font-bold text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Total */}
                <div className="border-t border-border mt-6 pt-6 space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-foreground pt-2 border-t border-border">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Shipping Address */}
              <div className="card-elegant p-6 animate-fade-in" style={{ animationDelay: '150ms' }}>
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-foreground">
                    Shipping Address
                  </h2>
                </div>
                <div className="text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">{orderData.shipping.name}</p>
                  <p>{orderData.shipping.address}</p>
                  <p>{orderData.shipping.city}, {orderData.shipping.state} {orderData.shipping.zip}</p>
                  <p>{orderData.shipping.country}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="card-elegant p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Contact Information
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>{orderData.shipping.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>{orderData.shipping.email}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="card-elegant p-6 animate-fade-in" style={{ animationDelay: '250ms' }}>
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Actions
                </h2>
                <div className="space-y-3">
                  <Button className="w-full gradient-primary">
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="w-full">
                    Contact Support
                  </Button>
                  <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10">
                    Cancel Order
                  </Button>
                </div>
              </div>

              {/* Payment Info */}
              <div className="card-elegant p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Payment Method
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💵</span>
                  <div>
                    <p className="font-medium text-foreground">Cash on Delivery</p>
                    <p className="text-sm text-muted-foreground">Pay when you receive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderDetails;
