import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from "@/pages/CartContext";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems } = useCart();
const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'Customize', path: '/customize' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="scroll-indicator" style={{ width: `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` }} />
      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'navbar-glass py-4' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
          {/* Logo */}
            
             <Link to="/" className="flex items-center space-x-3 group">
                  <img
                    src="/lovable-uploads/dd.jpg"
                    alt="Logo"
                    className="w-16 h-16 opacity-80 rounded-lg group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="text-2xl font-playfair font-bold bg-gradient-to-r from-green-400 via-green-500 to-purple-500 bg-clip-text text-transparent">
                    {/* Dump&Dripper */}
                  </span>
                </Link>




            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                    location.pathname === item.path
                      ? 'text-primary glow'
                      : 'text-foreground hover:text-primary hover:glow'
                  } group`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${
                    location.pathname === item.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </Link>
              ))}
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex items-center relative">
              <Input
                placeholder="Search Your Dripp..."
                className="w-64 pl-10 pr-4 glass-card border-glass-border/30 focus:border-primary/50 text-foreground placeholder:text-muted-foreground"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
             <Link to="/login" className="hidden md:flex">
                <Button variant="outline" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>
              {/* Cart */}
              <Link to="/cart">
                <div className="relative">
                  <Button variant="glass" size="icon" className="hover:scale-110">
                    <ShoppingCart className="w-5 h-5" />
                  </Button>

                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 text-xs bg-purple-600 text-white rounded-full flex items-center justify-center border-2 border-white shadow">
                      {cartCount}
                    </span>
                  )}
                </div>

              </Link>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden mt-4 transition-all duration-500 ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="glass-card p-6 space-y-4">
              {/* Mobile Search */}
              <div className="relative md:hidden">
                <Input
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 glass-card border-glass-border/30"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              </div>
              
              {/* Mobile Menu Items */}
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'bg-primary/20 text-primary glow'
                      : 'hover:bg-glass/50 text-foreground hover:text-primary'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Login */}
              <Link to="/login" className="w-full">
                 <Button variant="premium" className="w-full mt-4 flex items-center justify-center">
                <User className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};