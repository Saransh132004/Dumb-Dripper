import React from 'react';
import { Users, Target, Award, Heart, Sparkles, Palette, Truck, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const About = () => {
  const values = [
    { icon: Palette, title: 'Creative Expression', description: 'We believe fashion is a canvas for self-expression and creativity.' },
    { icon: Heart, title: 'Quality First', description: 'Premium materials and craftsmanship in every piece we create.' },
    { icon: Users, title: 'Community Driven', description: 'Building a community of fashion enthusiasts and trendsetters.' },
    { icon: Target, title: 'Innovation', description: 'Constantly pushing boundaries with new designs and technology.' }
  ];

  const features = [
    { icon: Sparkles, title: '3D Customization', description: 'Advanced 3D visualization for perfect custom designs' },
    { icon: Truck, title: 'Fast Delivery', description: 'Express shipping worldwide with tracking' },
    { icon: Shield, title: 'Quality Guarantee', description: '100% satisfaction guarantee on all products' },
    { icon: Award, title: 'Premium Materials', description: 'Only the finest fabrics and sustainable materials' }
  ];

  return (
   <div className="min-h-screen pt-24 bg-gradient-to-br from-emerald-200 via-fuchsia-100 to-purple-200">
  {/* Hero Section */}
  <section className="relative py-20 overflow-hidden">
    <div className="relative container mx-auto px-4 text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold mb-6">
        <span className="text">About</span>
        <br />
        <span className="bg-gradient-to-r from-green-600 via-purple-500 to-purple-800 bg-clip-text text-transparent">
          Dumb & DRIPPER
        </span>
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
        Redefining fashion through innovation, creativity, and sustainable practices. 
        We're not just a brand – we're a movement towards conscious fashion.
      </p>
    </div>
  </section>


      <div className="container mx-auto px-4 pb-20">
        {/* Our Story */}
        <section className="mb-20">
          <Card className="glass-card p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Text Section */}
              <div>
                <Badge variant="outline" className="mb-4">Our Story</Badge>
                <h2 className="text-3xl font-playfair font-bold mb-6">
                  <span className="text-primary glow">Born from Passion</span>
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Dumn & Dripper is a lifestyle brand born from the beauty of contrast — the bold and the minimal, the playful and the purposeful, the everyday and the expressive.</p>
                  <p>We create pieces that carry attitude in their simplicity and style in every detail. From elevated essentials to conversation-starting accessories, everything we design is meant to be worn, used, and felt.</p>
                  <p>Our name? A reminder that creativity doesn’t have to follow the rules. It can be a little offbeat, a little rebellious — and still beautiful. We celebrate imperfection, expression, and the quiet confidence of those who don’t try too hard to stand out — but always do.</p>
                  <p>Each drop is thoughtfully curated with quality, comfort, and individuality in mind. Whether it’s a tee, a mug, or a tote — we believe your everyday essentials should feel anything but ordinary.</p>
                  <p>Welcome to the world of Dumn & Dripper. Curated. Confident. Effortlessly different.</p>
                </div>
              </div>

              {/* Right Image Section */}
              <div className="flex justify-center">
                <img
                  src="/lovable-uploads/Dumb____Instagram_Profile_Picture_-removebg-preview.png"
                  alt="About Dumb & Dripper"
                  className="rounded-2xl shadow-lg w-full max-w-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Our Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl font-playfair font-bold mb-6">
              <span className="text-primary glow">What Drives Us</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values shape everything we do, from design to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} className="glass-card p-6 hover-scale transition-all duration-300">
                <div className="relative">
                  <value.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                  <div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-primary/20 rounded-full blur-sm"
                    style={{ animation: 'float 4s ease-in-out infinite', animationDelay: `${index * 0.5}s` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Why Choose Us</Badge>
            <h2 className="text-3xl font-playfair font-bold mb-6">
              <span className="text-primary glow">Premium Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={feature.title} className="glass-card p-6 text-center hover-scale transition-all duration-300">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                  <div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-accent/30 rounded-full blur-sm"
                    style={{ animation: 'float 3s ease-in-out infinite', animationDelay: `${index * 0.3}s` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
