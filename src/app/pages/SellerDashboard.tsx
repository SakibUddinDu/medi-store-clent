import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/shared/StatCard";
import OrderStatusBadge from "@/components/shared/OrderStatusBadge";
import MedicineDialog from "@/components/seller/MedicineDialog";
import { 
  LayoutDashboard, Package, ShoppingBag, ClipboardList, Settings, LogOut,
  DollarSign, TrendingUp, ShoppingCart, Users, Plus, Search, MoreVertical,
  Edit2, Trash2, Eye
} from "lucide-react";

const stats = [
  { title: "Total Revenue", value: "$24,580", change: "+12.5%", changeType: "positive" as const, icon: DollarSign },
  { title: "Total Orders", value: "156", change: "+8.2%", changeType: "positive" as const, icon: ShoppingCart },
  { title: "Products", value: "48", change: "+3", changeType: "neutral" as const, icon: Package },
  { title: "Customers", value: "1,234", change: "+15.3%", changeType: "positive" as const, icon: Users },
];

const inventory = [
  {
    id: "MED-001",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: 8.99,
    stock: 150,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
  },
  {
    id: "MED-002",
    name: "Vitamin D3 1000 IU",
    category: "Vitamins",
    price: 15.49,
    stock: 89,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&h=100&fit=crop",
  },
  {
    id: "MED-003",
    name: "Omega-3 Fish Oil",
    category: "Heart Health",
    price: 24.99,
    stock: 12,
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=100&h=100&fit=crop",
  },
  {
    id: "MED-004",
    name: "Antihistamine",
    category: "Allergy",
    price: 11.99,
    stock: 0,
    status: "Out of Stock",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=100&h=100&fit=crop",
  },
];

const recentOrders = [
  { id: "ORD-001", customer: "Sarah Johnson", date: "2 hours ago", total: 45.99, status: "placed" as const },
  { id: "ORD-002", customer: "Michael Chen", date: "5 hours ago", total: 32.50, status: "processing" as const },
  { id: "ORD-003", customer: "Emily Davis", date: "1 day ago", total: 78.25, status: "shipped" as const },
  { id: "ORD-004", customer: "Robert Wilson", date: "2 days ago", total: 156.00, status: "delivered" as const },
];

const SellerDashboard = () => {
  const sidebarLinks = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Package, label: "Inventory", active: false },
    { icon: ShoppingBag, label: "Orders", active: false },
    { icon: ClipboardList, label: "Reports", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  const getStockColor = (status: string) => {
    switch (status) {
      case "In Stock": return "text-accent bg-accent/10";
      case "Low Stock": return "text-amber-600 bg-amber-100 dark:bg-amber-900/30";
      case "Out of Stock": return "text-destructive bg-destructive/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-secondary/30">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="card-elegant p-4 sticky top-24 animate-fade-in-left">
                <nav className="space-y-1">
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

                <div className="border-t border-border mt-4 pt-4">
                  <button className="flex items-center gap-3 px-4 py-3 w-full text-destructive hover:bg-destructive/10 rounded-xl transition-all duration-300">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 space-y-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                    Seller Dashboard
                  </h1>
                  <p className="text-muted-foreground mt-1">
                    Manage your inventory and orders
                  </p>
                </div>
                <MedicineDialog mode="add">
                  <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Medicine
                  </button>
                </MedicineDialog>
              </div>

              {/* Stats Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={stat.title}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <StatCard {...stat} />
                  </div>
                ))}
              </div>

              {/* Inventory Table */}
              <div className="card-elegant animate-fade-in animation-delay-300">
                <div className="p-6 border-b border-border">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <h2 className="text-xl font-semibold text-foreground">Inventory</h2>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          className="pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 w-60"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Product</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Category</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Price</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Stock</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventory.map((item, index) => (
                        <tr
                          key={item.id}
                          className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors animate-fade-in"
                          style={{ animationDelay: `${(index + 4) * 50}ms` }}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary/50">
                                {/* <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                /> */}
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-muted-foreground">{item.category}</td>
                          <td className="p-4 font-medium text-foreground">${item.price.toFixed(2)}</td>
                          <td className="p-4 text-muted-foreground">{item.stock}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStockColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-end gap-1">
                              <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                                <Eye className="w-4 h-4 text-muted-foreground" />
                              </button>
                              <MedicineDialog
                                mode="edit"
                                medicine={{
                                  id: item.id,
                                  name: item.name,
                                  category: item.category,
                                  price: item.price,
                                  stock: item.stock,
                                  image: item.image,
                                }}
                              >
                                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                                  <Edit2 className="w-4 h-4 text-muted-foreground" />
                                </button>
                              </MedicineDialog>
                              <button className="p-2 rounded-lg hover:bg-destructive/10 transition-colors">
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="card-elegant animate-fade-in animation-delay-400">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">Recent Orders</h2>
                    <a href="/seller/orders" className="text-primary text-sm font-medium hover:underline">
                      View All
                    </a>
                  </div>
                </div>
                
                <div className="divide-y divide-border">
                  {recentOrders.map((order, index) => (
                    <div
                      key={order.id}
                      className="p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors animate-fade-in"
                      style={{ animationDelay: `${(index + 8) * 50}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium text-foreground">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.customer}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="text-sm text-muted-foreground">{order.date}</span>
                        <span className="font-medium text-foreground">${order.total.toFixed(2)}</span>
                        <OrderStatusBadge status={order.status} />
                        <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                          <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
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

export default SellerDashboard;
