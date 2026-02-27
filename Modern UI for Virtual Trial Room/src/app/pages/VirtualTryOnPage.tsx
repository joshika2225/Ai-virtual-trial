import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Heart, Share2, ShoppingCart, ArrowLeft, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function VirtualTryOnPage() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock outfit data
  const outfit = {
    id: itemId,
    name: "Elegant Red Evening Dress",
    price: 129,
    image: "https://images.unsplash.com/photo-1765248149274-8dad37faa1cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVkJTIwZHJlc3MlMjB3b21hbnxlbnwxfHx8fDE3NzE4Mjc3MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "Red",
    category: "Dresses",
    match: 95,
    description: "A stunning red evening dress perfect for special occasions. Made with premium fabric and elegant design.",
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Premium Silk Blend",
    care: "Dry clean only"
  };

  const handleTryAgain = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 1500);
  };

  const recommendedColors = [
    { name: "Coral Pink", hex: "#FF6B6B" },
    { name: "Teal Green", hex: "#14B8A6" },
    { name: "Golden Yellow", hex: "#F59E0B" },
    { name: "Peachy Orange", hex: "#FFAB91" }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate("/gallery")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Gallery
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Virtual Try-On Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden shadow-2xl">
              <div className="relative">
                <ImageWithFallback
                  src={outfit.image}
                  alt={outfit.name}
                  className="w-full h-[600px] object-cover"
                />
                {/* AI Processing Overlay */}
                {isProcessing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-12 h-12 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-lg">Processing Virtual Try-On...</p>
                    </div>
                  </div>
                )}
                {/* Match Badge */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-primary text-white rounded-full font-medium shadow-lg">
                  {outfit.match}% Perfect Match
                </div>
              </div>
            </Card>

            {/* Try Again Button */}
            <div className="mt-6 flex gap-4">
              <Button
                onClick={handleTryAgain}
                variant="outline"
                className="flex-1"
                disabled={isProcessing}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Different Pose
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </motion.div>

          {/* Right - Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Product Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-sm text-muted-foreground">
                    {outfit.category}
                  </span>
                  <h1 className="text-3xl font-bold mt-1">{outfit.name}</h1>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFavorite ? "fill-coral text-coral" : "text-muted-foreground"
                    }`}
                  />
                </button>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {outfit.description}
              </p>
            </div>

            {/* Price */}
            <Card className="p-6 bg-secondary">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">
                  ${outfit.price}
                </span>
                <span className="text-muted-foreground line-through">
                  ${outfit.price + 50}
                </span>
                <span className="px-2 py-1 bg-coral text-white rounded-md text-sm">
                  28% OFF
                </span>
              </div>
            </Card>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold mb-3">Select Size</h3>
              <div className="flex gap-3">
                {outfit.sizes.map((size) => (
                  <button
                    key={size}
                    className="w-16 h-12 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors font-medium"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended Colors Section */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Colors That Match Your Skin Tone</h3>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {recommendedColors.map((color) => (
                  <div key={color.name} className="text-center">
                    <div
                      className="w-full aspect-square rounded-xl shadow-md mb-2 cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <span className="text-xs text-muted-foreground">
                      {color.name}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Product Details */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Product Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Material</span>
                  <span className="font-medium">{outfit.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Care</span>
                  <span className="font-medium">{outfit.care}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Color Match</span>
                  <span className="font-medium text-primary">{outfit.match}%</span>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button className="flex-1 bg-primary hover:bg-primary/90 h-14">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={() => setIsFavorite(!isFavorite)}
                variant="outline"
                className="h-14 px-6"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite ? "fill-coral text-coral" : ""
                  }`}
                />
              </Button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              {[
                { label: "Free Shipping", icon: "🚚" },
                { label: "Easy Returns", icon: "↩️" },
                { label: "Secure Payment", icon: "🔒" }
              ].map((benefit) => (
                <div key={benefit.label} className="text-center">
                  <div className="text-2xl mb-2">{benefit.icon}</div>
                  <p className="text-xs text-muted-foreground">{benefit.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
