import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Heart, Filter, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface OutfitItem {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string;
  category: string;
  match: number;
}

export function GalleryPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);

  const outfits: OutfitItem[] = [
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
      id: "2",
      name: "Casual Blue Outfit",
      price: 79,
      image: "https://images.unsplash.com/photo-1768289222374-8019307d33f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwY2FzdWFsJTIwb3V0Zml0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NzE4Mjc3MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Blue",
      category: "Casual",
      match: 88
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
      id: "4",
      name: "Trendy Yellow Outfit",
      price: 110,
      image: "https://images.unsplash.com/photo-1765436607860-31ad5416d88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjB0cmVuZHklMjBvdXRmaXQlMjB3b21hbnxlbnwxfHx8fDE3NzE4Mjc3MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Yellow",
      category: "Tops",
      match: 90
    },
    {
      id: "5",
      name: "Pink Blouse Fashion",
      price: 65,
      image: "https://images.unsplash.com/photo-1763827058723-e4a5242a5672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwYmxvdXNlJTIwZmFzaGlvbiUyMHN0eWxlfGVufDF8fHx8MTc3MTgyNzcwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Pink",
      category: "Tops",
      match: 87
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
    },
    {
      id: "8",
      name: "Beige Neutral Fashion",
      price: 99,
      image: "https://images.unsplash.com/photo-1621341103818-01dada8c6ef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWlnZSUyMG5ldXRyYWwlMjBmYXNoaW9uJTIwb3V0Zml0fGVufDF8fHx8MTc3MTgyNzcxMHww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "Beige",
      category: "Casual",
      match: 85
    }
  ];

  const categories = ["Dresses", "Tops", "Casual", "Formal"];
  const colors = ["Red", "Blue", "Green", "Yellow", "Pink", "Coral", "Teal", "Beige"];

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const filteredOutfits = outfits.filter((outfit) => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(outfit.category);
    const colorMatch = selectedColors.length === 0 || selectedColors.includes(outfit.color);
    const priceMatch = outfit.price >= priceRange[0] && outfit.price <= priceRange[1];
    return categoryMatch && colorMatch && priceMatch;
  });

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  setSelectedCategories((prev) =>
                    checked
                      ? [...prev, category]
                      : prev.filter((c) => c !== category)
                  );
                }}
              />
              <Label htmlFor={category} className="cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="font-semibold mb-4">Colors</h3>
        <div className="space-y-3">
          {colors.map((color) => (
            <div key={color} className="flex items-center gap-2">
              <Checkbox
                id={color}
                checked={selectedColors.includes(color)}
                onCheckedChange={(checked) => {
                  setSelectedColors((prev) =>
                    checked ? [...prev, color] : prev.filter((c) => c !== color)
                  );
                }}
              />
              <Label htmlFor={color} className="cursor-pointer">
                {color}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={500}
          step={10}
          className="mt-2"
        />
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCategories([]);
          setSelectedColors([]);
          setPriceRange([0, 500]);
        }}
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Outfit Gallery</h1>
            <p className="text-muted-foreground">
              {filteredOutfits.length} items matching your skin tone
            </p>
          </div>
          <Button
            variant="outline"
            className="lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <Card className="p-6 sticky top-24">
              <FilterSidebar />
            </Card>
          </aside>

          {/* Mobile Filter Overlay */}
          {showFilters && (
            <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                className="absolute left-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Filters</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(false)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <FilterSidebar />
              </motion.div>
            </div>
          )}

          {/* Gallery Grid */}
          <div className="flex-1">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOutfits.map((outfit, index) => (
                <motion.div
                  key={outfit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="group overflow-hidden hover:shadow-xl transition-shadow">
                    <div
                      className="relative cursor-pointer"
                      onClick={() => navigate(`/try-on/${outfit.id}`)}
                    >
                      <ImageWithFallback
                        src={outfit.image}
                        alt={outfit.name}
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Match Badge */}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white rounded-full text-sm font-medium shadow-lg">
                        {outfit.match}% Match
                      </div>
                      {/* Favorite Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(outfit.id);
                        }}
                        className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            favorites.includes(outfit.id)
                              ? "fill-coral text-coral"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <Button className="w-full bg-white text-foreground hover:bg-white/90">
                          Try On
                        </Button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2">{outfit.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">
                          ${outfit.price}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {outfit.category}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
