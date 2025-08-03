import React from "react";
import {
  Minus, Plus, Trash2, ShoppingBag, CreditCard, Truck, ArrowLeft, Download, RotateCcw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useCart } from "@/pages/CartContext";

export const Cart = () => {
  const { cart, addToCart } = useCart();

  const updateQuantity = (id: number, newQuantity: number) => {
    const item = cart.find((item) => item.id === id);
    if (!item) return;

    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const removeItem = (id: number) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const resetCart = () => {
    localStorage.removeItem("cart");
    window.dispatchEvent(new Event("storage"));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity ?? 1), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const downloadInvoice = () => {
    const invoiceText = cart.map(item => {
      return `• ${item.title} x${item.quantity} - $${(item.price * (item.quantity ?? 1)).toFixed(2)}`;
    }).join('\n');

    const fullText = `
      === LuxeVista Emporium Invoice ===

${invoiceText}

Subtotal: $${subtotal.toFixed(2)}
Shipping: ${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
Tax: $${tax.toFixed(2)}
Total: $${total.toFixed(2)}

Thank you for shopping with LuxeVista Emporium!
`;

    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoice.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-24 text-center">
        <ShoppingBag className="mx-auto w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <Link to="/shop">
          <Button variant="premium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 bg-gradient-hero">
      <div className="container mx-auto px-4 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Shopping Cart
          </h1>
          <p className="text-lg text-muted-foreground">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <Card key={item.id} className="glass-card p-6">
                <div className="flex gap-4">
                 <img
                    src={item.images?.[0] || '/fallback.jpg'}
                    alt={item.title}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{item.title}</h3>
                      <Button size="icon" variant="ghost" onClick={() => removeItem(item.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>

                    <div className="flex gap-4 my-2">
                      {item.size && <Badge>Size: {item.size}</Badge>}
                      {item.color && <Badge>Color: {item.color}</Badge>}
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Rs.{item.price.toFixed(2)}</span>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, (item.quantity ?? 1) - 1)}>
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span>{item.quantity ?? 1}</span>
                        <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, (item.quantity ?? 1) + 1)}>
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <div className="flex flex-col md:flex-row gap-4 mt-6">
              <Link to="/shop">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              {/* <Button variant="secondary" onClick={resetCart}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset Cart
              </Button> */}
              <Button variant="default" onClick={downloadInvoice}>
                <Download className="w-4 h-4 mr-2" />
                Download Invoice
              </Button>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-6">
            <Card className="glass-card p-6">
              <h3 className="text-xl font-bold mb-4">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between"><span>Subtotal</span><span>Rs.{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>Rs.{tax.toFixed(2)}</span></div>
              </div>
              <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">Rs.{total.toFixed(2)}</span>
              </div>
              <Button className="mt-6 w-full" variant="premium">
                <CreditCard className="w-4 h-4 mr-2" />
                Proceed to Checkout
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
