import React, { useState } from 'react';
import { Grid, List, Star, Heart, ShoppingCart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCart, ProductType } from "@/pages/CartContext";
import { Link } from 'react-router-dom';
 // ✅ Optional: define a product type if needed

export const products = [
  {
    id: 1,
    images: [
      '/lovable-uploads/a2c88f34-b690-4c0d-bf15-839199534966.png',
      '/lovable-uploads/A2.jpg'
    ],
    title: 'Billie Eilish Vintage Tee',
    price: 899,
    originalPrice: 1199.99,
    rating: 5,
    reviews: 234,
    colors: ['Maroon', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'New',
    category: 'Artist Collection',
    description: 'Premium cotton tee with Billie Eilish vintage print. Comfortable, stylish, and perfect for music lovers.'
  },
  {
    id: 2,
    images: [
      '/lovable-uploads/86ca5318-011d-4f78-98ac-c87c83c6c874.png',
      '/lovable-uploads/B2.jpg'
    ],
    title: 'Wildflower Quote Tee',
    price: 799,
    originalPrice: 1299.99,
    rating: 5,
    reviews: 189,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Sale',
    category: 'Quotes',
    description: 'Inspirational wildflower quote t-shirt, made with breathable fabric and lasting print quality.'
  },
  {
    id: 3,
    images: [
      '/lovable-uploads/c41c4b11-b09c-459a-b42a-eadbd2e23bcd.png',
      '/lovable-uploads/E2.jpg'
    ],
    title: 'Stranger Things Retro',
    price: 699,
    originalPrice: 1240.99,
    rating: 5,
    reviews: 156,
    colors: ['Purple', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Limited',
    category: 'TV Series',
    description: 'Throwback retro design inspired by Stranger Things, crafted with soft premium fabric.'
  },
  {
    id: 4,
    images: [
      '/lovable-uploads/d35746f7-9607-4178-8de3-4af280ed9245.png',
      '/lovable-uploads/G1.jpg'
    ],
    title: 'Anime Recognition Tee',
    price: 899,
    originalPrice: 1042.99,
    rating: 5,
    reviews: 203,
    colors: ['White', 'Cream'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Popular',
    category: 'Anime',
    description: 'Show your anime passion with this recognition tee, made for comfort and bold styling.'
  },
  {
    id: 5,
    images: [
      '/lovable-uploads/519bad34-3ffd-4b37-806a-2c5488cd8a61.png',
      '/lovable-uploads/H2.jpg'
    ],
    title: 'Birds of Feather Design',
    price: 599,
    originalPrice: 1122.99,
    rating: 5,
    reviews: 167,
    colors: ['Maroon', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Featured',
    category: 'Artist Collection',
    description: 'Elegant birds of feather design tee, printed with high-quality inks for lasting style.'
  },
  {
    id: 6,
    images: [
      '/lovable-uploads/d6.jpg',
      '/lovable-uploads/d7.jpg'
    ],
    title: 'Spider',
    price: 699,
    originalPrice: 1122.99,
    rating: 5,
    reviews: 145,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Artist Collection',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 7,
    images: [
      '/lovable-uploads/d10.jpg',
      '/lovable-uploads/G1.jpg'
    ],
    title: 'Eyes Chico Classic',
    price: 499,
    originalPrice: 1077.99,
    rating: 5,
    reviews: 198,
    colors: ['Maroon', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Classic',
    category: 'Quotes',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 8,
    images: [
      '/lovable-uploads/7e8855b1-ab51-4f30-9adc-820a00928bac.png',
      '/lovable-uploads/K2.jpg'
    ],
    title: 'Eyes Chico Dark Edition',
    price: 499,
    originalPrice: 1077.99,
    rating: 5,
    reviews: 176,
    colors: ['Black', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Classic',
    category: 'Quotes',
    description: 'Dark edition of Eyes Chico tee for a bold and modern statement style.'
  },
  {
    id: 9,
    images: [
      '/lovable-uploads/6d5de599-2daa-41d9-ba73-8e55b8052354.png',
      '/lovable-uploads/M2.jpg'
    ],
    title: 'Hit Me Hard and Soft',
    price: 599,
    originalPrice: 1099.99,
    rating: 5,
    reviews: 221,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    category: 'Artist Collection',
    description: 'Statement tee with “Hit Me Hard and Soft” print, made with ultra-soft cotton.'
  },
   {
    id: 10,
    images: [
      '/lovable-uploads/d1.jpg'
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Beabadoobee',
    price: 699,
    originalPrice: 1099.99,
    rating: 5,
    reviews: 221,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    category: 'Quotes',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 11,
    images: [
      '/lovable-uploads/d2.jpg'
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Billie Eilish Vintage Tee',
    price: 799,
    originalPrice: 1099.99,
    rating: 5,
    reviews: 221,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    category: 'Artist Collection',
    description: 'Premium cotton tee with Billie Eilish vintage print. Comfortable, stylish, and perfect for music lovers.'
  },
  {
    id: 12,
    images: [
      '/lovable-uploads/d14.jpg',
      '/lovable-uploads/d15.jpg'
    ],
    title: 'Double Decker Bus',
    price: 599,
    originalPrice: 999.99,
    rating: 4,
    reviews: 105,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    category: 'Quotes',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 13,
    images: [
      '/lovable-uploads/d20.jpg',
      // '/lovable-uploads/d15.jpg'
    ],
    title: 'Freedom Vibes',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 222,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Classic',
    category: 'Quotes',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 14,
    images: [
      '/lovable-uploads/d21.jpg',
      '/lovable-uploads/M2.jpg'
    ],
    title: 'Demons Slayer',
    price: 999,
    originalPrice: 2999.99,
    rating: 4,
    reviews: 202,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Classic',
    category: 'Trending',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
   {
    id: 15,
    images: [
      '/lovable-uploads/d18.png',
      '/lovable-uploads/M2.jpg'
    ],
    title: 'Swagger',
    price: 499,
    originalPrice: 999.99,
    rating: 5,
    reviews: 200,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Artist Collection',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
   {
    id: 16,
    images: [
      '/lovable-uploads/d5.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Spider Unisex',
    price: 599,
    originalPrice: 999.99,
    rating: 5,
    reviews: 100,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Artist Collection',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 17,
    images: [
      '/lovable-uploads/d3.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: '',
    price: 899,
    originalPrice: 1999.99,
    rating: 4,
    reviews: 105,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    category: 'Artist Collection',
    description: 'Premium cotton tee with Billie Eilish vintage print. Comfortable, stylish, and perfect for music lovers.'
  },
   {
    id: 18,
    images: [
      '/lovable-uploads/d9.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Broken Heart',
    price: 799,
    originalPrice: 1999.99,
    rating: 5,
    reviews: 190,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'New',
    category: 'Artist Collection',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 19,
    images: [
      '/lovable-uploads/d4.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'The Marias',
    price: 499,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Artist Collection',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 20,
    images: [
      '/lovable-uploads/d17.png',
      '/lovable-uploads/M2.jpg'
    ],
    title: 'Tired',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Quotes',
    description: 'Oversize Dropshoulder unisex T-shirt.'
  },
  {
    id: 21,
    images: [
      '/lovable-uploads/design_page-0001.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Multi-color Bags',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Bags',
    description: 'Crafted with premium materials and timeless design, this bag is the perfect blend of style and functionality.'
  },
  {
    id: 22,
    images: [
      '/lovable-uploads/design_page-0002.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Mint-Green Aesthetic Bag',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Bags',
    description: 'Crafted with premium materials and timeless design, this bag is the perfect blend of style and functionality.'
  },
  {
    id: 23,
    images: [
      '/lovable-uploads/design_page-0003.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Pink Aesthetic Bag',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Bags',
    description: 'Crafted with premium materials and timeless design, this bag is the perfect blend of style and functionality.'
  },
  {
    id: 24,
    images: [
      '/lovable-uploads/design_page-0004.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'White Aesthetic Bag',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Bags',
    description: 'Crafted with premium materials and timeless design, this bag is the perfect blend of style and functionality.'
  },
  {
    id: 25,
    images: [
      '/lovable-uploads/design_page-0005.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Stylish Caps',
    price: 499,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Caps',
    description: 'Unisex Caps'
  },
  {
    id: 26,
    images: [
      '/lovable-uploads/design_page-0006.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Aesthetic Caps',
    price: 499,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Caps',
    description: 'Unisex Caps'
  },
  {
    id: 27,
    images: [
      '/lovable-uploads/design_page-0007.jpg',
      // '/lovable-uploads/M2.jpg'
    ],
    title: 'Aesthetic bags',
    price: 699,
    originalPrice: 999.99,
    rating: 4,
    reviews: 180,
    colors: ['Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    category: 'Bags',
    description: 'Crafted with premium materials and timeless design, this bag is the perfect blend of style and functionality.'
  },
];


export const Shop = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<number[]>([]);

  const { addToCart, cart } = useCart(); // ✅ Using shared cart context

  const handleAddToCart = (product: ProductType) => {
    addToCart(product);
  };

  const categories = ['All', 'Artist Collection', 'Quotes', 'TV Series', 'Anime','Bags','Caps'];
  // const sortOptions = [
  //   { value: 'featured', label: 'Featured' },
  //   // { value: 'price-low', label: 'Price: Low to High' },
  //   // { value: 'price-high', label: 'Price: High to Low' },
  //   { value: 'newest', label: 'Newest' },
  //   { value: 'rating', label: 'Highest Rated' },
  // ];

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 text-center bg-gradient-to-r from-[#A8D8B9] via-[#D8C2E1] to-[#9B8FCB]">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-playfair text-gray-900 drop-shadow-md">
            Premium Collection
          </h1>
          <p className="text-lg text-gray-800 max-w-2xl mx-auto drop-shadow-sm">
            Discover our exclusive range of 3D-designed luxury apparel
          </p>
        </div>
      </section>



      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="glass-card p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass-card border-glass-border/30"
              />
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'premium' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* View + Sort */}
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'premium' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'premium' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
              {/* <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-glass border border-glass-border/30 rounded-lg"
              >
                {/* {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))} */}
              {/* </select>  */}
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <Card className={`glass-card p-0 overflow-hidden border-glass-border/30 ${viewMode === 'list' ? 'flex flex-row' : ''}`}>
                {/* Image */}
                                <div className={`${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                  <Link to={`/product/${product.id}`}>
                  <img
                    src={product.images[0]}   // ✅ fixed
                    alt={product.title}
                    className={`${viewMode === 'list' ? 'w-full h-48' : 'w-full h-80'} object-cover`}
                  />
                  </Link>
                </div>

                {/* Product Info */}
                <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(product.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-primary fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>

                  <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{product.category}</p>

                  

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xl font-bold text-primary">Rs.{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          Rs.{product.originalPrice}
                        </span>
                      )}
                    </div>

                    <Button
                      variant="glass"
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {cart.find(p => p.id === product.id) ? 'Added' : 'Add'}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Products
          </Button>
        </div>
      </div>
    </div>
  );
};
