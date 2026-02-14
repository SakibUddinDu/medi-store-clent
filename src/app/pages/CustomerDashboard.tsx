import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OrderStatusBadge from "@/components/shared/OrderStatusBadge";
import { User, Package, MapPin, CreditCard, Settings, LogOut, ChevronRight, Edit2 } from "lucide-react";

const orders = [
  {
    id: "ORD-2024-001",
    date: "Jan 15, 2024",
    status: "delivered" as const,
    total: 45.99,
    items: 3,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-2024-002",
    date: "Jan 20, 2024",
    status: "shipped" as const,
    total: 32.50,
    items: 2,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-2024-003",
    date: "Jan 25, 2024",
    status: "processing" as const,
    total: 78.25,
    items: 5,
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=100&h=100&fit=crop",
  },
];

const addresses = [
  {
    id: 1,
    type: "Home",
    default: true,
    name: "John Doe",
    address: "123 Health Street, Apt 4B",
    city: "New York, NY 10001",
    phone: "+1 (234) 567-890",
  },
  {
    id: 2,
    type: "Office",
    default: false,
    name: "John Doe",
    address: "456 Business Ave, Floor 12",
    city: "New York, NY 10002",
    phone: "+1 (234) 567-891",
  },
];

const CustomerDashboard = () => {
  const sidebarLinks = [
    { icon: User, label: "Profile", active: true },
    { icon: Package, label: "Orders", active: false },
    { icon: MapPin, label: "Addresses", active: false },
    { icon: CreditCard, label: "Payment Methods", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <div className="card-elegant p-6 sticky top-24 animate-fade-in-left">
                {/* Profile Summary */}
                <div className="flex items-center gap-4 pb-6 border-b border-border">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/10">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">John Doe</h3>
                    <p className="text-sm text-muted-foreground">john@example.com</p>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="mt-6 space-y-1">
                  {sidebarLinks.map((link, index) => (
                    <a
                      key={link.label}
                      href="#"
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 animate-fade-in ${
                        link.active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <link.icon className="w-5 h-5" />
                      <span className="font-medium">{link.label}</span>
                    </a>
                  ))}
                </nav>

                {/* Logout */}
                <button className="flex items-center gap-3 px-4 py-3 mt-4 w-full text-destructive hover:bg-destructive/10 rounded-xl transition-all duration-300">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 space-y-8">
              {/* Welcome Header */}
              <div className="animate-fade-in">
                <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  Welcome back, John!
                </h1>
                <p className="text-muted-foreground mt-1">
                  Manage your account and view your orders
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Orders", value: "24", color: "bg-primary/10 text-primary" },
                  { label: "Pending", value: "2", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
                  { label: "Delivered", value: "22", color: "bg-accent/20 text-accent" },
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className="card-elegant p-5 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color.split(' ')[1]}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="animate-fade-in animation-delay-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Recent Orders</h2>
                  <a href="/orders" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                    View All <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
                
                <div className="space-y-4">
                  {orders.map((order, index) => (
                    <div
                      key={order.id}
                      className="card-elegant p-5 animate-fade-in"
                      style={{ animationDelay: `${(index + 3) * 100}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-secondary/50 flex-shrink-0">
                          <img
                            src={order.image}
                            alt="Order"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <p className="font-semibold text-foreground">{order.id}</p>
                            <OrderStatusBadge status={order.status} />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {order.items} items • ${order.total.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                        </div>
                        <a
                          href={`/orders/${order.id}`}
                          className="p-2 rounded-lg hover:bg-secondary transition-colors"
                        >
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Saved Addresses */}
              <div className="animate-fade-in animation-delay-300">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Saved Addresses</h2>
                  <button className="text-primary text-sm font-medium hover:underline">
                    + Add New
                  </button>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {addresses.map((address, index) => (
                    <div
                      key={address.id}
                      className="card-elegant p-5 relative animate-fade-in"
                      style={{ animationDelay: `${(index + 6) * 100}ms` }}
                    >
                      {address.default && (
                        <span className="absolute top-4 right-4 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          Default
                        </span>
                      )}
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground">{address.type}</span>
                      </div>
                      <p className="text-foreground">{address.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{address.address}</p>
                      <p className="text-sm text-muted-foreground">{address.city}</p>
                      <p className="text-sm text-muted-foreground mt-2">{address.phone}</p>
                      <button className="flex items-center gap-1 text-primary text-sm mt-4 hover:underline">
                        <Edit2 className="w-3 h-3" />
                        Edit
                      </button>
                    </div>
                  ))}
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

export default CustomerDashboard;
