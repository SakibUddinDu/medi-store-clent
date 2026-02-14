import { Search, ShoppingCart, User, Pill } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { MobileMenuToggle } from "./MobileMenuToggle";
import Link from "next/link";

const Navbar = () => {


  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Categories", href: "/categories" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Pill className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold gradient-text">MediStore</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link font-medium py-2"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Search Bar */}
         <SearchBar />

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button className="relative p-2.5 rounded-full hover:bg-secondary transition-colors duration-300 group">
              <ShoppingCart className="w-5 h-5 text-foreground/80 group-hover:text-primary transition-colors duration-300" />
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full gradient-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center animate-scale-in">
                3
              </span>
            </button>

            {/* Auth Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <a href="/login" className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300">
                Login
              </a>
              <a href="/register" className="btn-primary text-sm px-5 py-2.5">
                Sign Up
              </a>
            </div>

            {/* User Avatar (when logged in - hidden by default) */}
            <button className="hidden p-2 rounded-full hover:bg-secondary transition-colors duration-300">
              <User className="w-5 h-5 text-foreground/80" />
            </button>

            {/* Mobile Menu Toggle */}
            <MobileMenuToggle />
          </div>
        </div>

        {/* Mobile Menu */}
        {/* <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${isMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}> */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-out `}>
          {/* Mobile Search */}
          <div className="relative mb-4 md:hidden">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search medicines..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
            />
          </div>

          {/* Mobile Nav Links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-3 rounded-xl text-foreground/80 hover:text-primary hover:bg-secondary transition-all duration-300 font-medium animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Auth */}
          <div className="flex gap-3 mt-4 sm:hidden">
            <a href="/login" className="flex-1 py-3 text-center rounded-xl border border-border font-medium hover:border-primary hover:text-primary transition-all duration-300">
              Login
            </a>
            <a href="/register" className="flex-1 py-3 text-center rounded-xl gradient-primary text-primary-foreground font-medium">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
