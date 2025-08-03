import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-primary opacity-50" />
      
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-30 h-30 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
             <img
               src="/lovable-uploads/dd.jpg"  // Replace with your actual logo path
               alt="Logo"
               className="w-40 h-40 object-contain"
                />
              </div>
{/* 
              <span className="text-2xl font-playfair font-bold bg-gradient-to-r from-green-400 via-green-500 to-purple-500 bg-clip-text text-transparent">
    Dump&Dripper
  </span> */}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Discover the future of fashion with our premium 3D-designed clothing collection. 
              Where luxury meets innovation.
            </p>
            <div className="flex space-x-4">
              <Button variant="glass" size="icon" className="hover:scale-110">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="glass" size="icon" className="hover:scale-110">
                <Twitter className="w-5 h-5" />
              </Button>
              <a
                  href="https://www.instagram.com/dumbdripper?igsh=bmF2M2IzbDJheGpm"  // Replace with your Instagram URL
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="glass" size="icon" className="hover:scale-110">
                    <Instagram className="w-5 h-5" />
                  </Button>
                </a>

            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-playfair font-semibold text-primary glow">Quick Links</h3>
            <div className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
              //  { name: 'Shipping Info', path: '/shipping' },
                // { name: 'Returns', path: '/returns' },
                // { name: 'Track Order', path: '/track' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300 group"
                >
                  <span className="relative">
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h3 className="text-xl font-playfair font-semibold text-primary glow">Support</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>dumbdripper@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+91-7678675629</span>
              </div>
              <div className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <span>Kamla Nagar, Delhi, India</span>
              </div>
              <div className="space-y-2 pt-4">
                <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <Link to="/faq" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-6">
            <h3 className="text-xl font-playfair font-semibold text-primary glow">Stay Updated</h3>
            <p className="text-muted-foreground">
              Subscribe to our newsletter for exclusive offers and latest fashion trends.
            </p>
            <div className="space-y-4">
              <div className="flex flex-col space-y-2">
                <Input
                  placeholder="Enter your email"
                  className="glass-card border-glass-border/30 focus:border-primary/50"
                />
                <Button variant="premium" className="w-full">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                By subscribing, you agree to our privacy policy and terms of service.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-glass-border/30">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground">
                © 2025 Dumb&Dripper. All rights reserved. Crafted with passion for fashion.
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <span className="text-sm text-muted-foreground">Powered by 3D Innovation</span>
              <div className="w-2 h-2 bg-gradient-primary rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
    </footer>
  );
};