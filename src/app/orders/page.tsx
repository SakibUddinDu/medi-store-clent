import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OrderStatusBadge from "@/components/shared/OrderStatusBadge";
import { Package, Search, Filter, ChevronRight, Calendar } from "lucide-react";

const orders = [
  {
    id: "ORD-2024-001",
    date: "Jan 15, 2024",
    status: "delivered" as const,
    total: 45.99,
    items: [
      { name: "Paracetamol 500mg", quantity: 2, price: 8.99, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop" },
      { name: "Vitamin D3", quantity: 1, price: 15.49, image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&h=100&fit=crop" },
    ],
  },
  {
    id: "ORD-2024-002",
    date: "Jan 20, 2024",
    status: "shipped" as const,
    total: 32.50,
    items: [
      { name: "Omega-3 Fish Oil", quantity: 1, price: 24.99, image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=100&h=100&fit=crop" },
    ],
  },
  {
    id: "ORD-2024-003",
    date: "Jan 25, 2024",
    status: "processing" as const,
    total: 78.25,
    items: [
      { name: "Multivitamin Complex", quantity: 2, price: 22.99, image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=100&h=100&fit=crop" },
      { name: "Antihistamine", quantity: 3, price: 11.99, image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=100&h=100&fit=crop" },
    ],
  },
  {
    id: "ORD-2024-004",
    date: "Jan 28, 2024",
    status: "placed" as const,
    total: 156.00,
    items: [
      { name: "Blood Pressure Monitor", quantity: 1, price: 89.99, image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=100&h=100&fit=crop" },
      { name: "First Aid Kit", quantity: 1, price: 45.00, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop" },
    ],
  },
  {
    id: "ORD-2024-005",
    date: "Feb 01, 2024",
    status: "cancelled" as const,
    total: 29.99,
    items: [
      { name: "Cough Syrup", quantity: 2, price: 14.99, image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&h=100&fit=crop" },
    ],
  },
];

const Orders = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  My Orders
                </h1>
                <p className="text-muted-foreground">
                  Track and manage your orders
                </p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="card-elegant p-4 mb-6 animate-fade-in animation-delay-100">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search orders by ID or product..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                />
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:bg-secondary transition-colors">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Date Range</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:bg-secondary transition-colors">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm">Filter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="space-y-4">
            {orders.map((order, index) => (
              <div
                key={order.id}
                className="card-elegant overflow-hidden animate-fade-in"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                {/* Order Header */}
                <div className="p-5 border-b border-border bg-secondary/30">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="font-semibold text-foreground">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <OrderStatusBadge status={order.status} />
                      <span className="font-semibold text-foreground">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5">
                  <div className="space-y-3">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-secondary/50 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity} × ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <p className="font-medium text-foreground">
                          ${(item.quantity * item.price).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} item{order.items.length > 1 ? 's' : ''}
                    </p>
                    <a
                      href={`/orders/${order.id}`}
                      className="flex items-center gap-1 text-primary text-sm font-medium hover:underline"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-8 animate-fade-in">
            <button className="px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm">
              Previous
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  page === 1
                    ? "bg-primary text-primary-foreground"
                    : "border border-border hover:bg-secondary"
                }`}
              >
                {page}
              </button>
            ))}
            <button className="px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Orders;
