import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface FavoriteItem {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string;
  category: string;
  match: number;
}

export function FavoritesPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: "1",
      name: "Elegant Red Evening Dress",
      price: 129,
      image: "https://images.unsplash.com/photo-1765248149274-8dad37faa1cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVkJTIwZHJlc3MlMjB3b21hbnxlbnwxfHx8fDE3NzE4Mjc3MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Red",
      category: "Dresses",
      match: 95
    },
    {
      id: "3",
      name: "Green Summer Dress",
      price: 95,
      image: "https://images.unsplash.com/photo-1762341546612-67b07ee9020e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHN1bW1lciUyMGRyZXNzJTIwc3R5bGV8ZW58MXx8fHwxNzcxODI3NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Green",
      category: "Dresses",
      match: 92
    },
    {
      id: "6",
      name: "Coral Evening Dress",
      price: 145,
      image: "https://images.unsplash.com/photo-1634294509705-87b207ef352e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JhbCUyMGRyZXNzJTIwZWxlZ2FudCUyMHdvbWFufGVufDF8fHx8MTc3MTgyNzcwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Coral",
      category: "Dresses",
      match: 96
    },
    {
      id: "7",
      name: "Teal Stylish Look",
      price: 89,
      image: "https://images.unsplash.com/photo-1704775986647-b2fd38120e9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFsJTIwb3V0Zml0JTIwc3R5bGlzaCUyMGxvb2t8ZW58MXx8fHwxNzcxODI3NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Teal",
      category: "Casual",
      match: 94
    }
  ]);

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = favorites.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background px-4 py-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              My Favorites
            </h1>
            <p className="text-muted-foreground">
              {favorites.length} {favorites.length === 1 ? "item" : "items"} in your collection
            </p>
          </div>

          {favorites.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Heart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold mb-3">
                No Favorites Yet
              </h2>
              <p className="text-muted-foreground mb-6">
                Start adding items to your favorites from the gallery
              </p>
              <Button onClick={() => navigate("/gallery")} className="bg-primary hover:bg-primary/90">
                Browse Gallery
              </Button>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Favorites List */}
              <div className="lg:col-span-2 space-y-4">
                {favorites.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="p-4 hover:shadow-lg transition-shadow">
                      <div className="flex gap-4">
                        {/* Image */}
                        <div
                          className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
                          onClick={() => navigate(`/try-on/${item.id}`)}
                        >
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between">
                              <div
                                className="cursor-pointer"
                                onClick={() => navigate(`/try-on/${item.id}`)}
                              >
                                <h3 className="font-semibold mb-1 hover:text-primary transition-colors">
                                  {item.name}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                  {item.category} • {item.color}
                                </p>
                              </div>
                              <button
                                onClick={() => removeFavorite(item.id)}
                                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-5 h-5 text-destructive" />
                              </button>
                            </div>
                            <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">
                              <Heart className="w-3 h-3 fill-current" />
                              {item.match}% Match
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-2xl font-bold text-primary">
                              ${item.price}
                            </span>
                            <Button
                              size="sm"
                              className="bg-primary hover:bg-primary/90"
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Summary Card */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-semibold mb-6">Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Items</span>
                      <span>{favorites.length}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Estimated Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="pt-4 border-t border-border flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span className="text-primary">${totalPrice}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full bg-primary hover:bg-primary/90 h-12">
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add All to Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate("/gallery")}
                    >
                      Continue Shopping
                    </Button>
                  </div>

                  {/* Benefits */}
                  <div className="mt-6 pt-6 border-t border-border space-y-3">
                    {[
                      { label: "Free Shipping", icon: "🚚" },
                      { label: "30-Day Returns", icon: "↩️" },
                      { label: "Secure Checkout", icon: "🔒" }
                    ].map((benefit) => (
                      <div key={benefit.label} className="flex items-center gap-3">
                        <span className="text-xl">{benefit.icon}</span>
                        <span className="text-sm text-muted-foreground">
                          {benefit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
