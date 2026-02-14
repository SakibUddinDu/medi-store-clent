import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/shared/StatCard";
import OrderStatusBadge from "@/components/shared/OrderStatusBadge";
import { 
  LayoutDashboard, Users, Package, ShoppingBag, FolderTree, Settings, LogOut,
  DollarSign, TrendingUp, UserCheck, Store, Search, MoreVertical, Ban, CheckCircle,
  ChevronDown, Plus
} from "lucide-react";

const stats = [
  { title: "Total Revenue", value: "$158,420", change: "+18.5%", changeType: "positive" as const, icon: DollarSign },
  { title: "Total Orders", value: "2,456", change: "+12.2%", changeType: "positive" as const, icon: ShoppingBag },
  { title: "Active Users", value: "8,234", change: "+25.3%", changeType: "positive" as const, icon: UserCheck },
  { title: "Active Sellers", value: "156", change: "+8", changeType: "neutral" as const, icon: Store },
];

const users = [
  {
    id: "USR-001",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Customer",
    orders: 24,
    joined: "Jan 15, 2024",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "USR-002",
    name: "HealthCare Plus",
    email: "contact@healthcare.com",
    role: "Seller",
    orders: 156,
    joined: "Dec 10, 2023",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
  },
  {
    id: "USR-003",
    name: "Michael Chen",
    email: "michael@example.com",
    role: "Customer",
    orders: 8,
    joined: "Jan 20, 2024",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "USR-004",
    name: "VitaCore Pharmacy",
    email: "sales@vitacore.com",
    role: "Seller",
    orders: 89,
    joined: "Nov 5, 2023",
    status: "Banned",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

const recentOrders = [
  { id: "ORD-2024-001", customer: "Sarah Johnson", seller: "HealthCare Plus", total: 45.99, status: "delivered" as const },
  { id: "ORD-2024-002", customer: "Michael Chen", seller: "VitaCore", total: 32.50, status: "shipped" as const },
  { id: "ORD-2024-003", customer: "Emily Davis", seller: "HealthCare Plus", total: 78.25, status: "processing" as const },
  { id: "ORD-2024-004", customer: "Robert Wilson", seller: "NutriVit", total: 156.00, status: "placed" as const },
];

const categories = [
  { name: "Pain Relief", products: 245, status: "Active" },
  { name: "Vitamins", products: 189, status: "Active" },
  { name: "Heart Health", products: 156, status: "Active" },
  { name: "Digestive Health", products: 98, status: "Active" },
  { name: "Skin Care", products: 167, status: "Inactive" },
];

const AdminDashboard = () => {
  const sidebarLinks = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: Users, label: "Users", active: false },
    { icon: Package, label: "Products", active: false },
    { icon: ShoppingBag, label: "Orders", active: false },
    { icon: FolderTree, label: "Categories", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-secondary/30">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="card-elegant p-4 sticky top-24 animate-fade-in-left">
                <div className="flex items-center gap-3 px-4 py-3 mb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold">A</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Admin Panel</p>
                    <p className="text-xs text-muted-foreground">MediStore</p>
                  </div>
                </div>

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
              <div className="animate-fade-in">
                <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-1">
                  Platform overview and management
                </p>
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

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Users Table */}
                <div className="lg:col-span-2 card-elegant animate-fade-in animation-delay-300">
                  <div className="p-6 border-b border-border">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <h2 className="text-xl font-semibold text-foreground">User Management</h2>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Search users..."
                            className="pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 w-48"
                          />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm font-medium hover:border-primary transition-all duration-200">
                          Role
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Role</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                          <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user, index) => (
                          <tr
                            key={user.id}
                            className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors animate-fade-in"
                            style={{ animationDelay: `${(index + 4) * 50}ms` }}
                          >
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={user.avatar}
                                  alt={user.name}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                  <p className="font-medium text-foreground">{user.name}</p>
                                  <p className="text-xs text-muted-foreground">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                user.role === "Seller" 
                                  ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                                  : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                user.status === "Active"
                                  ? "bg-accent/20 text-accent"
                                  : "bg-destructive/10 text-destructive"
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-end gap-1">
                                {user.status === "Active" ? (
                                  <button className="p-2 rounded-lg hover:bg-destructive/10 transition-colors" title="Ban User">
                                    <Ban className="w-4 h-4 text-destructive" />
                                  </button>
                                ) : (
                                  <button className="p-2 rounded-lg hover:bg-accent/10 transition-colors" title="Unban User">
                                    <CheckCircle className="w-4 h-4 text-accent" />
                                  </button>
                                )}
                                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Categories */}
                <div className="card-elegant animate-fade-in animation-delay-400">
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-foreground">Categories</h2>
                      <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                        <Plus className="w-4 h-4 text-primary" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-border">
                    {categories.map((category, index) => (
                      <div
                        key={category.name}
                        className="p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors animate-fade-in"
                        style={{ animationDelay: `${(index + 8) * 50}ms` }}
                      >
                        <div>
                          <p className="font-medium text-foreground">{category.name}</p>
                          <p className="text-xs text-muted-foreground">{category.products} products</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          category.status === "Active"
                            ? "bg-accent/20 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {category.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="card-elegant animate-fade-in animation-delay-500">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-foreground">Platform Orders</h2>
                    <a href="/admin/orders" className="text-primary text-sm font-medium hover:underline">
                      View All
                    </a>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Order ID</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Customer</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Seller</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Total</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, index) => (
                        <tr
                          key={order.id}
                          className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors animate-fade-in"
                          style={{ animationDelay: `${(index + 13) * 50}ms` }}
                        >
                          <td className="p-4 font-medium text-foreground">{order.id}</td>
                          <td className="p-4 text-muted-foreground">{order.customer}</td>
                          <td className="p-4 text-muted-foreground">{order.seller}</td>
                          <td className="p-4 font-medium text-foreground">${order.total.toFixed(2)}</td>
                          <td className="p-4">
                            <OrderStatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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

export default AdminDashboard;
