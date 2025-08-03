import React from 'react';
import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of 3D Fashion Design',
    excerpt: 'Discover how 3D technology is revolutionizing the fashion industry and creating new possibilities for designers and consumers alike.',
    image: '/lovable-uploads/a2c88f34-b690-4c0d-bf15-839199534966.png',
    author: 'Sarah Johnson',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Technology',
    featured: true
  },
  {
    id: 2,
    title: 'Sustainable Fashion: Our Commitment',
    excerpt: 'Learn about our eco-friendly processes and how we\'re making fashion more sustainable without compromising on style.',
    image: '/lovable-uploads/86ca5318-011d-4f78-98ac-c87c83c6c874.png',
    author: 'Mike Chen',
    date: '2024-01-12',
    readTime: '3 min read',
    category: 'Sustainability',
    featured: false
  },
  {
    id: 3,
    title: 'Artist Collaborations: Behind the Scenes',
    excerpt: 'Go behind the scenes of our latest artist collaborations and see how we bring creative visions to life.',
    image: '/lovable-uploads/c41c4b11-b09c-459a-b42a-eadbd2e23bcd.png',
    author: 'Emily Rodriguez',
    date: '2024-01-10',
    readTime: '7 min read',
    category: 'Design',
    featured: true
  },
  {
    id: 4,
    title: 'Styling Tips for Statement Tees',
    excerpt: 'Master the art of styling statement tees for any occasion with our expert tips and tricks.',
    image: '/lovable-uploads/d35746f7-9607-4178-8de3-4af280ed9245.png',
    author: 'Jessica Kim',
    date: '2024-01-08',
    readTime: '4 min read',
    category: 'Style',
    featured: false
  },
  {
    id: 5,
    title: 'The Psychology of Color in Fashion',
    excerpt: 'Explore how colors affect mood and perception, and learn to choose the perfect hues for your wardrobe.',
    image: '/lovable-uploads/519bad34-3ffd-4b37-806a-2c5488cd8a61.png',
    author: 'Dr. Alex Thompson',
    date: '2024-01-05',
    readTime: '6 min read',
    category: 'Psychology',
    featured: false
  },
  {
    id: 6,
    title: 'From Concept to Creation: Our Design Process',
    excerpt: 'Take a deep dive into our creative process and see how ideas transform into wearable art.',
    image: '/lovable-uploads/38c735b6-b586-44f6-a8f7-2f92b7d0cd1a.png',
    author: 'David Park',
    date: '2024-01-03',
    readTime: '8 min read',
    category: 'Process',
    featured: true
  }
];

export const Blog = () => {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);
  const team = [
    {
      name: 'Neha',
      role: 'Partner',
      bio: 'Visionary designer in fashion innovation.'
    },
    {
      name: 'Ruby',
      role: 'Partner',
      bio: 'Expert in sustainable fashion and modern aesthetics.'
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-20 text-center bg-gradient-to-r from-[#A8D8B9] via-[#D8C2E1] to-[#9B8FCB]">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 text-gray-900 drop-shadow-md">
            <span className="text">Fashion</span> Insights
          </h1>
          <p className="text-xl text-gray-800 max-w-2xl mx-auto drop-shadow-sm">
            Stay updated with the latest trends, tips, and behind-the-scenes stories from the fashion world
          </p>
        </div>
      </section>


      <div className="container mx-auto px-4 pb-20">
        {/* Featured Posts */}
        <section className="mb-16">
          <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
            <span className="text-primary glow">Featured</span> Articles
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.slice(0, 2).map((post) => (
              <Card key={post.id} className="glass-card overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="relative h-64">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="default" className="mb-2">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="group">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
         {/* Team */}
        <section className="mb-20">
          <div className="text-center mb-12">
           <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
            Our <span className="text-primary glow">Team</span>
          </h2>
            <h2 className="text-3xl font-playfair font-bold mb-6">
              <span className="text-primary glow">Meet the Visionaries</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The creative minds behind Dumb & DRIPPER's innovative approach to fashion.
            </p>
          </div>

          <div className="flex justify-center gap-8 flex-wrap">

            {team.map((member, index) => (
              <Card key={member.name} className="glass-card p-8 text-center hover-scale transition-all duration-300">
                <div className="relative">
                  {/* Avatar placeholder */}
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-elegant">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <Badge variant="outline" className="mb-4">{member.role}</Badge>
                  <p className="text-muted-foreground">{member.bio}</p>
                  
                  <div 
                    className="absolute top-4 right-4 w-4 h-4 bg-primary/20 rounded-full blur-sm"
                    style={{ 
                      animation: 'float 5s ease-in-out infinite',
                      animationDelay: `${index * 0.7}s`
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* All Posts
        <section>
          <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
            Latest <span className="text-primary glow">Stories</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...featuredPosts.slice(2), ...regularPosts].map((post) => (
              <Card key={post.id} className="glass-card overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="relative h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-black/50 backdrop-blur-sm">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      <div className="flex items-center gap-1 mb-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-3">
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section> */}

        {/* Newsletter Signup */}
        <section className="mt-20">
          <Card className="glass-card p-12 text-center">
            <h3 className="text-3xl font-playfair font-bold mb-4">
              Stay <span className="text-primary glow">Updated</span>
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and never miss our latest fashion insights, 
              exclusive behind-the-scenes content, and early access to new collections.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-glass border border-glass-border/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
              />
              <Button variant="premium" size="lg">
                Subscribe
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};