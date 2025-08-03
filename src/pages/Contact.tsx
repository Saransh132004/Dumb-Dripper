import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-20 text-center bg-gradient-to-br from-emerald-200 via-fuchsia-100 to-purple-200">
  <div className="container mx-auto px-4 relative z-10">
    <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 text-gray-900 drop-shadow-md">
      <span className="text">Get in</span> Touch
    </h1>
    <p className="text-xl text-gray-800 max-w-2xl mx-auto drop-shadow-sm">
      We'd love to hear from you. Send us a message and we'll respond as soon as possible.
    </p>
  </div>
</section>


      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <Card className="glass-card p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                  <p className="text-muted-foreground mb-2">Send us an email anytime!</p>
                  <a href="mailto:support@luxewear.com" className="text-primary hover:glow transition-all">
                   dumbdripper@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center shadow-glow">
                  <Phone className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                  <p className="text-muted-foreground mb-2">Mon-Fri from 8am to 5pm</p>
                  <a href="tel:+15551234567" className="text-primary hover:glow transition-all">
                    +91-7678675629
                  </a>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-glow rounded-xl flex items-center justify-center shadow-glow">
                  <MapPin className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
                  <p className="text-muted-foreground mb-2">Come say hello at our office</p>
                  <address className="text-primary not-italic">
                    Kamla Nagar, Delhi, India
                  </address>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-playfair font-bold mb-4">
                  Send us a <span className="text-primary glow">Message</span>
                </h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="glass-card border-glass-border/30 focus:border-primary/50 h-12"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className="glass-card border-glass-border/30 focus:border-primary/50 h-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    <MessageCircle className="w-4 h-4 inline mr-2" />
                    Subject
                  </label>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?"
                    className="glass-card border-glass-border/30 focus:border-primary/50 h-12"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your inquiry..."
                    className="glass-card border-glass-border/30 focus:border-primary/50 min-h-32 resize-none"
                    rows={6}
                    required
                  />
                </div>

                <div className="text-center">
                  <Button type="submit" variant="premium" size="lg" className="w-full md:w-auto px-12">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </div>
              </form>
            </Card>

            {/* FAQ Section */}
            <Card className="glass-card p-8 mt-8">
              <h3 className="text-2xl font-playfair font-bold mb-6 text-center">
                Frequently Asked <span className="text-primary glow">Questions</span>
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    question: "How long does shipping take?",
                    answer: "Standard shipping takes 5-7 business days. Express shipping options are available at checkout."
                  },
                  {
                    question: "What's your return policy?",
                    answer: "We offer a 30-day return policy for all items in original condition with tags attached."
                  },
                  {
                    question: "Do you offer international shipping?",
                    answer: "Yes, we ship worldwide! International shipping costs and delivery times vary by location."
                  },
                  {
                    question: "Can I customize any design?",
                    answer: "Most of our designs can be customized. Visit our Customize page to explore options."
                  }
                ].map((faq, index) => (
                  <div key={index} className="border-b border-glass-border/30 pb-4 last:border-b-0">
                    <h4 className="font-semibold mb-2 text-primary">{faq.question}</h4>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};