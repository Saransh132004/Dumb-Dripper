// Updated Customize.tsx
import React, { useState, useRef } from 'react';
import { Palette, Shirt, Type, Download, RotateCcw, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toPng } from 'html-to-image';
import download from 'downloadjs';
import { SketchPicker } from 'react-color';
import { useCart } from '@/pages/CartContext';

export const Customize = () => {
  const [selectedColor, setSelectedColor] = useState('#8B0000');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedText, setSelectedText] = useState('YOUR TEXT');
  const [selectedFont, setSelectedFont] = useState('Arial');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { addToCart } = useCart();

  const previewRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imageOptions = [
    '/lovable-uploads/d1.png', '/lovable-uploads/d2.png', '/lovable-uploads/d3.png',
    '/lovable-uploads/d4.png', '/lovable-uploads/d5.png', '/lovable-uploads/d6.png',
    '/lovable-uploads/d7.png', '/lovable-uploads/d8.png', '/lovable-uploads/d9.png',
    '/lovable-uploads/d10.png',
  ];

  const colors = [
    { name: 'Maroon', value: '#8B0000' }, { name: 'Black', value: '#000000' },
    { name: 'Navy', value: '#1e3a8a' }, { name: 'Purple', value: '#7c3aed' },
    { name: 'White', value: '#ffffff' }, { name: 'Gray', value: '#6b7280' },
    { name: 'Red', value: '#dc2626' }, { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#facc15' }, { name: 'Green', value: '#10b981' },
    { name: 'Teal', value: '#14b8a6' }, { name: 'Cyan', value: '#06b6d4' },
    { name: 'Blue', value: '#3b82f6' }, { name: 'Indigo', value: '#6366f1' },
    { name: 'Pink', value: '#ec4899' }, { name: 'Rose', value: '#f43f5e' },
    { name: 'Brown', value: '#78350f' }, { name: 'Olive', value: '#6b8e23' },
    { name: 'Gold', value: '#FFD700' }, { name: 'Silver', value: '#C0C0C0' },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const fonts = ['Arial', 'Helvetica', 'Georgia', 'Times New Roman', 'Courier New', 'Playfair Display', 'Inter'];

  const handleDownload = () => {
    if (!previewRef.current) return;
    toPng(previewRef.current, { cacheBust: true })
      .then((dataUrl) => download(dataUrl, 'tshirt-design.png'))
      .catch((err) => console.error('Download failed:', err));
  };

  const handleAddToCart = () => {
    if (!previewRef.current) return;
    toPng(previewRef.current, { cacheBust: true })
      .then((dataUrl) => {
        addToCart({
          id: Date.now(),
          images: [dataUrl],
          title: 'Customized Product',
          price: 499,
          originalPrice: 799,
          rating: 4.8,
          reviews: 120,
          colors: [],
          sizes: [],
          badge: 'Custom',
          category: 'Custom',
          description: 'Customized product',
          color: selectedColor,
          size: selectedSize,
        });
      })
      .catch((err) => console.error('Cart image generation failed:', err));
  };

  const handleReset = () => {
    setSelectedColor('#8B0000');
    setSelectedSize('M');
    setSelectedText('YOUR TEXT');
    setSelectedFont('Arial');
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="relative py-20 text-center bg-gradient-to-r from-[#A8D8B9] via-[#D8C2E1] to-[#9B8FCB]">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 text-gray-900 drop-shadow-md">
            <span className="text">Create</span> Your Vision
          </h1>
          <p className="text-xl text-gray-800 max-w-2xl mx-auto drop-shadow-sm">
            Design your perfect piece with our advanced 3D customization tools
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card className="glass-card p-8">
              <h3 className="text-2xl font-playfair font-bold mb-6 text-center">
                <span className="text-primary glow">Live Preview</span>
              </h3>
              <div className="relative aspect-square max-w-md mx-auto" ref={previewRef}>
                <div
                  className="w-full h-full rounded-2xl shadow-3d overflow-hidden relative group"
                  style={{ backgroundColor: selectedColor === '#ffffff' ? '#f3f4f6' : selectedColor }}
                >
                  <div className="absolute inset-8 bg-gradient-to-br from-white/20 to-black/10 rounded-xl flex flex-col items-center justify-center">
                    {selectedImage && <img src={selectedImage} alt="Selected design" className="w-24 h-24 mb-4 object-contain" />}
                    <div className="text-center p-4" style={{ fontFamily: selectedFont, color: selectedColor === '#ffffff' ? '#000' : '#fff' }}>
                      <div className="text-2xl font-bold mb-2">{selectedText}</div>
                      <div className="text-sm opacity-70">100% COTTON</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 rounded-2xl" />
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-black/20 backdrop-blur-sm text-white">
                      Size {selectedSize}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-8 justify-center">
                <Button variant="outline" size="sm" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4 mr-2" /> Reset
                </Button>
                <Button variant="premium" size="sm" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" /> Download Preview
                </Button>
              </div>
            </Card>

            <div className="mt-6 glass-card p-6 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {imageOptions.map((img, index) => (
                  <div key={index} className={`relative cursor-pointer rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 ${selectedImage === img ? 'ring-4 ring-primary' : ''}`} onClick={() => setSelectedImage(img)}>
                    <img src={img} alt={`design-${index}`} className="w-full h-48 object-cover rounded-xl" />
                    {selectedImage === img && <div className="absolute inset-0 bg-primary/40 flex items-center justify-center"><Check className="text-white" size={32} /></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
  {/* Color Selection */}
  <Card className="glass-card p-6">
    <h4 className="text-xl font-semibold mb-4 flex items-center">
      <Palette className="w-5 h-5 mr-2 text-primary" />
      Select Color
    </h4>
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-6">
      {colors.map((color) => (
        <div
          key={color.value}
          className={`relative cursor-pointer p-3 rounded-lg border-2 transition-all duration-300 ${
            selectedColor === color.value
              ? 'border-primary shadow-glow scale-105'
              : 'border-glass-border/30 hover:border-primary/50'
          }`}
          onClick={() => setSelectedColor(color.value)}
        >
          <div
            className="w-full h-8 rounded-md mb-2"
            style={{ backgroundColor: color.value }}
          />
          <span className="text-sm font-medium">{color.name}</span>
        </div>
      ))}
    </div>

    <div className="flex flex-col items-center">
      <label className="mb-2 text-sm font-medium">Or Pick Any Color</label>
      <SketchPicker
        color={selectedColor}
        onChangeComplete={(color) => setSelectedColor(color.hex)}
        disableAlpha
      />
    </div>
  </Card>

  {/* Size Selection */}
  <Card className="glass-card p-6">
    <h4 className="text-xl font-semibold mb-4 flex items-center">
      <Shirt className="w-5 h-5 mr-2 text-primary" />
      Choose Size
    </h4>
    <div className="grid grid-cols-3 gap-3">
      {sizes.map((size) => (
        <Button
          key={size}
          variant={selectedSize === size ? 'premium' : 'outline'}
          onClick={() => setSelectedSize(size)}
          className="h-12"
        >
          {size}
        </Button>
      ))}
    </div>
  </Card>

  {/* Text Customization */}
  <Card className="glass-card p-6">
    <h4 className="text-xl font-semibold mb-4 flex items-center">
      <Type className="w-5 h-5 mr-2 text-primary" />
      Custom Text
    </h4>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Text Content</label>
        <input
          type="text"
          value={selectedText}
          onChange={(e) => setSelectedText(e.target.value)}
          className="w-full px-4 py-3 bg-glass border border-glass-border/30 rounded-lg text-foreground focus:border-primary/50 focus:outline-none"
          placeholder="Enter your text"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Font Family</label>
        <select
          value={selectedFont}
          onChange={(e) => setSelectedFont(e.target.value)}
          className="w-full px-4 py-3 bg-glass border border-glass-border/30 rounded-lg text-foreground focus:border-primary/50 focus:outline-none"
        >
          {fonts.map((font) => (
            <option key={font} value={font}>{font}</option>
          ))}
        </select>
      </div>
    </div>
  </Card>

  {/* Action Buttons */}
  <Card className="glass-card p-6">
    <div className="text-center space-y-4">
      <div className="text-3xl font-bold text-primary">Rs.499.99</div>
      <p className="text-muted-foreground">Premium customized piece</p>
      <div className="space-y-3">
        <Button variant="premium" size="lg" className="w-full" onClick={handleAddToCart}>
          Add to Cart - Rs.499.99
        </Button>
        <Button variant="outline" size="lg" className="w-full">
          Save Design
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Free shipping on orders over Rs.999. Expected delivery: 5-7 business days.
      </p>
    </div>
  </Card>
</div>

        </div>
      </div>
    </div>
  );
};
