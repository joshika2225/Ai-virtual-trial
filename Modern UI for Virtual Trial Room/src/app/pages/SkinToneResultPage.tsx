import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function SkinToneResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const photoUrl = location.state?.photoUrl;

  const skinToneData = {
    type: "Warm Undertone",
    category: "Spring",
    hex: "#F5D5B5",
    description: "You have a warm, peachy undertone with golden hues. Colors that complement your skin tone will enhance your natural glow."
  };

  const recommendedColors = [
    { name: "Coral Pink", hex: "#FF6B6B", category: "Primary" },
    { name: "Teal Green", hex: "#14B8A6", category: "Primary" },
    { name: "Warm Beige", hex: "#F5DEB3", category: "Neutral" },
    { name: "Golden Yellow", hex: "#F59E0B", category: "Accent" },
    { name: "Terracotta", hex: "#E07856", category: "Warm" },
    { name: "Sage Green", hex: "#84A98C", category: "Cool" },
    { name: "Peachy Orange", hex: "#FFAB91", category: "Warm" },
    { name: "Sky Blue", hex: "#87CEEB", category: "Cool" }
  ];

  const colorsToAvoid = [
    { name: "Pure Black", hex: "#000000" },
    { name: "Ash Gray", hex: "#B2BEB5" },
    { name: "Icy Blue", hex: "#E0F2F1" },
    { name: "Hot Pink", hex: "#FF1493" }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-12 bg-gradient-to-br from-purple-50 via-white to-teal-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full mb-4">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">Analysis Complete!</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Your Skin Tone Profile
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover the colors that will make you shine
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Photo & Skin Tone */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {photoUrl && (
              <Card className="p-4 shadow-lg">
                <img
                  src={photoUrl}
                  alt="Your photo"
                  className="w-full h-64 object-cover rounded-xl mb-4"
                />
                <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                  <div
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                    style={{ backgroundColor: skinToneData.hex }}
                  ></div>
                  <div>
                    <div className="font-semibold">{skinToneData.type}</div>
                    <div className="text-sm text-muted-foreground">
                      {skinToneData.category} Season
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <Card className="p-6 shadow-lg">
              <h3 className="font-semibold mb-3">About Your Skin Tone</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {skinToneData.description}
              </p>
            </Card>
          </motion.div>

          {/* Right Column - Color Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Recommended Colors */}
            <Card className="p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Best Colors For You</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {recommendedColors.map((color, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="group cursor-pointer"
                  >
                    <div
                      className="w-full aspect-square rounded-2xl shadow-md group-hover:shadow-xl transition-shadow mb-2"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div className="text-sm font-medium">{color.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {color.category}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Colors to Avoid */}
            <Card className="p-6 shadow-lg">
              <h3 className="font-semibold mb-4">Colors to Avoid</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {colorsToAvoid.map((color, index) => (
                  <div key={index} className="opacity-60">
                    <div
                      className="w-full aspect-square rounded-2xl shadow-md mb-2"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div className="text-sm font-medium">{color.name}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/upload")}
                variant="outline"
                className="flex-1"
              >
                Try Another Photo
              </Button>
              <Button
                onClick={() => navigate("/gallery")}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                Browse Outfits
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
