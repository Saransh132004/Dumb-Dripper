import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { Blog } from "./pages/Blog";
import { Customize }  from "./pages/Customize";
import { Contact } from "./pages/Contact";
import { Cart } from "./pages/Cart";
import { About } from "./pages/About";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/Login";
import SignUpPage from "./pages/Signup";
import { CartProvider } from "./pages/CartContext";
import { ProductDetail } from "./pages/ProductDetail";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CartProvider> {/* 👈 Wrap all routes */}
        <BrowserRouter>
          <div className="min-h-screen bg-gradient-hero">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/customize" element={<Customize />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
