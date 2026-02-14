import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { User, Mail, Phone, MapPin, Calendar, Camera, Save, Shield, Bell, CreditCard } from "lucide-react";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("personal");

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payment", label: "Payment Methods", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-8">
          <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <div className="card-elegant p-6 mb-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-primary/10 ring-4 ring-primary/20">
                    {/* <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    /> */}
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-center sm:text-left">
                  <h1 className="text-2xl font-display font-bold text-foreground">John Doe</h1>
                  <p className="text-muted-foreground">john@example.com</p>
                  <p className="text-sm text-muted-foreground mt-1">Member since January 2024</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="card-elegant mb-6 animate-fade-in animation-delay-100">
              <div className="flex overflow-x-auto border-b border-border">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors relative ${
                      activeTab === tab.id
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "personal" && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="text-lg font-semibold text-foreground">Personal Information</h2>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">First Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input defaultValue="John" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Last Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input defaultValue="Doe" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input type="email" defaultValue="john@example.com" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input type="tel" defaultValue="+1 (234) 567-890" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm font-medium text-foreground">Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input defaultValue="123 Health Street, Apt 4B, New York, NY 10001" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Date of Birth</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input type="date" defaultValue="1990-05-15" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Gender</label>
                        <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not">Prefer not to say</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button className="btn-primary flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "security" && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="text-lg font-semibold text-foreground">Security Settings</h2>
                    
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl border border-border">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">Password</p>
                            <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
                          </div>
                          <button className="btn-secondary text-sm">Change Password</button>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">Two-Factor Authentication</p>
                            <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                          </div>
                          <button className="btn-primary text-sm">Enable</button>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">Active Sessions</p>
                            <p className="text-sm text-muted-foreground">Manage your logged-in devices</p>
                          </div>
                          <button className="text-primary text-sm font-medium hover:underline">View All</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "notifications" && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
                    
                    <div className="space-y-4">
                      {[
                        { title: "Order Updates", description: "Get notified about your order status" },
                        { title: "Promotions", description: "Receive special offers and discounts" },
                        { title: "Newsletter", description: "Weekly health tips and product updates" },
                        { title: "SMS Notifications", description: "Receive notifications via SMS" },
                      ].map((item, index) => (
                        <div key={index} className="p-4 rounded-xl border border-border">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">{item.title}</p>
                              <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked={index < 2} />
                              <div className="w-11 h-6 bg-muted rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "payment" && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-foreground">Payment Methods</h2>
                      <button className="btn-secondary text-sm">+ Add New</button>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl border border-primary bg-primary/5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-8 rounded bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                              VISA
                            </div>
                            <div>
                              <p className="font-medium text-foreground">•••• •••• •••• 4242</p>
                              <p className="text-sm text-muted-foreground">Expires 12/25</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">Default</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-8 rounded bg-gradient-to-r from-red-500 to-yellow-500 flex items-center justify-center text-white text-xs font-bold">
                              MC
                            </div>
                            <div>
                              <p className="font-medium text-foreground">•••• •••• •••• 8888</p>
                              <p className="text-sm text-muted-foreground">Expires 06/26</p>
                            </div>
                          </div>
                          <button className="text-primary text-sm font-medium hover:underline">Set Default</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Profile;
