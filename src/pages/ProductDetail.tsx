import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { Button } from '@/components/ui/button';
import { useCart } from "@/pages/CartContext";
import { products } from "@/pages/Shop";

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showSizeChart, setShowSizeChart] = useState(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="container mx-auto text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Product not found</h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }

    addToCart({
      ...product,
      size: selectedSize, // ✅ store selected size
    });
  };

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="glass-card grid md:grid-cols-2 gap-10 p-6">
        {/* Product Images */}
        <div>
          {/* Main Zoomable Image */}
          <div className="border rounded-lg overflow-hidden mb-4">
            <Zoom>
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                className="w-full h-[500px] object-cover"
              />
            </Zoom>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                className={`w-24 h-24 object-cover cursor-pointer rounded-lg border-2 ${
                  selectedImage === index ? 'border-primary' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <div className="flex items-center gap-2 mb-4">
            {[...Array(product.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-primary fill-current" />
            ))}
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <p className="text-lg text-muted-foreground mb-4">{product.category}</p>

          {/* <div className="flex gap-2 mb-4">
            {product.colors.map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full border-2 border-glass-border/50"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div> */}

          {/* ✅ Selectable Sizes */}
          <div className="flex flex-col mb-6">
            <div className="flex gap-2 mb-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 text-sm rounded border ${
                    selectedSize === size
                      ? 'bg-primary text-white border-primary'
                      : 'bg-glass/50 border-glass-border/30 hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowSizeChart(true)}
              className="text-primary underline text-sm hover:text-primary/80 w-fit"
            >
              View Size Chart
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">Rs.{product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                Rs.{product.originalPrice}
              </span>
            )}
          </div>

          <Button
            variant="premium"
            size="lg"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {cart.find(p => p.id === product.id) ? 'Added to Cart' : 'Add to Cart'}
          </Button>

          {/* Product Description */}
          <div className="mt-6 p-4 bg-glass/40 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Product Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>
        </div>
      </div>

      {/* ✅ Size Chart Modal */}
      {showSizeChart && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-lg shadow-lg relative">
            <button
              onClick={() => setShowSizeChart(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4">Size Chart</h2>
            <table className="w-full border border-gray-200 text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-3 py-2">Size</th>
                  <th className="border px-3 py-2">Chest (in)</th>
                  <th className="border px-3 py-2">Length (in)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2">S</td>
                  <td className="border px-3 py-2">36</td>
                  <td className="border px-3 py-2">26</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">M</td>
                  <td className="border px-3 py-2">38</td>
                  <td className="border px-3 py-2">27</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">L</td>
                  <td className="border px-3 py-2">40</td>
                  <td className="border px-3 py-2">28</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">XL</td>
                  <td className="border px-3 py-2">42</td>
                  <td className="border px-3 py-2">29</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">XXL</td>
                  <td className="border px-3 py-2">44</td>
                  <td className="border px-3 py-2">30</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
