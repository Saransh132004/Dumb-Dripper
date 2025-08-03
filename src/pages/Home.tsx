import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCart, ProductType } from "@/pages/CartContext";

export const Home = () => {
  const [showPrompt, setShowPrompt] = React.useState(false);
const handleAddToCart = (product: ProductType) => {
  addToCart(product);
  setShowPrompt(true);
  setTimeout(() => setShowPrompt(false), 1500); // hides after 1.5 sec
};

  const { addToCart } = useCart();
const featuredProducts: ProductType[] = [
  {
    id: 1,
    images: [
      '/lovable-uploads/d11.jpg'
    ],
    title: 'Billie Eilish Collection',
    description: 'Inspired by Billie Eilish’s style, soft cotton.',
    price: 499,
    originalPrice: 699,
    rating: 5,
    reviews: 120,
    badge: 'New',
    colors: ['Black', 'White'],
    sizes: ['S', 'M', 'L'],
    category: 'Duralex',
    quantity: 1,
  },
  {
    id: 2,
    images: [
      '/lovable-uploads/d16.png'
    ],
    title: 'Arctic Monkeys',
    description: 'Colorful floral designs, breathable fabric.',
    price: 599,
    originalPrice: 799,
    rating: 5,
    reviews: 95,
    badge: 'Popular',
    colors: ['Pink', 'Blue'],
    sizes: ['M', 'L', 'XL'],
    category: 'Ocean',
    quantity: 1,
  },
  {
    id: 3,
    images: [
      '/lovable-uploads/d19.png'
    ],
    title: 'Rhude',
    description: 'Fan-favorite design from the Upside Down.',
    price: 699,
    originalPrice: 899,
    rating: 5,
    reviews: 80,
    badge: 'Limited',
    colors: ['Red', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'RCR',
    quantity: 1,
  },
   {
    id: 4,
    images: [
      '/lovable-uploads/design_page-0002.jpg'
    ],
    title: 'Mint-Green Aesthetic Bag',
    description: 'Fan-favorite design from the Upside Down.',
    price: 699,
    originalPrice: 899,
    rating: 5,
    reviews: 80,
    badge: 'Limited',
    colors: ['Red', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'RCR',
    quantity: 1,
  },
   {
    id: 5,
    images: [
      '/lovable-uploads/design_page-0003.jpg'
    ],
    title: 'Pink Aesthetic Bag',
    description: 'Fan-favorite design from the Upside Down.',
    price: 699,
    originalPrice: 899,
    rating: 5,
    reviews: 80,
    badge: 'Limited',
    colors: ['Red', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'RCR',
    quantity: 1,
  },
   {
    id: 3,
    images: [
      '/lovable-uploads/design_page-0006.jpg'
    ],
    title: 'Aesthetic Caps',
    description: 'Fan-favorite design from the Upside Down.',
    price: 499,
    originalPrice: 899,
    rating: 5,
    reviews: 80,
    badge: 'Limited',
    colors: ['Red', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'RCR',
    quantity: 1,
  },
];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-2xl float"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute inset-0 w-full h-full bg-[url('/lovable-uploads/G2.jpg')] bg-cover bg-center z-0" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto space-y-8">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-playfair font-bold leading-tight">
              {/* <span className="text-3d glow">Dumb&Dripper</span> */}
              <br />
              {/* <span className="bg-gradient-to-r from-green-400 via-purple-500 to-purple-800 bg-clip-text text-transparent">Elevated Streetwear</span> */}
              <br />
              {/* <span className="text-foreground">Crafted for Bold Expression</span> */}
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {/* Unleash your identity with fashion that speaks your vibe. */}
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Link to="/shop">
                <Button variant="premium" size="xl" className="group">
                  Explore Collection
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              <Link to="/customize">
                <Button variant="outline" size="xl">
                  <Sparkles className="w-6 h-6 mr-2" />
                  Customize Now
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto">
              {/* Soft. Strong. Sustainable. */}
              <div className="glass-card p-6 text-center">
                <Star className="w-8 h-8 mx-auto mb-4 text-primary glow" />
                <div className="text-3xl font-bold text-primary mb-2">3x</div>
                <div className="text-muted-foreground">Soft. Strong. Sustainable.</div>
              </div>

              {/* 3D Designed */}
              <div className="glass-card p-6 text-center">
                <Zap className="w-8 h-8 mx-auto mb-4 text-primary glow" />
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Aesthetic</div>
              </div>

              {/* WhatsApp Contact */}
              <a
                href="https://wa.me/+917678675629?text=Hi%2C%20I%20need%20help%20with%20your%20product"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 text-center hover:shadow-lg transition"
              >
                <img
                  src="/lovable-uploads/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="w-8 h-8 mx-auto mb-4"
                />
                <div className="text-3xl font-bold text-primary mb-2">WhatsApp</div>
                <div className="text-muted-foreground">Tap to chat with us</div>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              <span className="text">Featured</span> Collection
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular pieces, designed with cutting-edge 3D technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {featuredProducts.map((product) => (
    <Card key={product.id} className="glass-card p-0 overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-80 object-cover transform transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-gradient-primary px-3 py-1 rounded-full text-sm font-semibold text-primary-foreground">
            {product.badge}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center mb-2">
          {[...Array(product.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-primary fill-current" />
          ))}
        </div>
        <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-colors">
          {product.title}
        </h3>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">Rs.{product.price}</span>
          <Button variant="glass" size="sm" onClick={() => handleAddToCart(product)}>
            Add to Cart
          </Button>

        </div>
      </div>
    </Card>
  ))}
  {showPrompt && (
  <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg z-50 transition-all">
    ✅ Added to cart!
  </div>
)}

</div>


          <div className="text-center mt-12">
            <Link to="/shop">
              <Button variant="outline" size="lg">
                View All Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Why Choose <span className="text">Dumb&Dripper</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: '3D Design',
                description:
                  'Every piece crafted with cutting-edge 3D technology for perfect fit and style.',
              },
              {
                icon: Shield,
                title: 'Premium Quality',
                description:
                  '100% Cotton with bio wash treatment and all other types of fabric.',
              },
              {
                icon: Zap,
                title: 'Fast Delivery',
                description:
                  'Express shipping worldwide with real-time tracking and insurance.',
              },
              {
                icon: Star,
                title: 'Satisfaction',
                description:
                  '7-day return + exchange. No return and exchange on custom design',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-card p-8 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-6 shadow-glow group-hover:animate-glow-pulse">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-primary">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
