import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import { Camera, Palette, Sparkles, Heart, Zap, Shield } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-teal-50 py-20 px-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-border">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  AI-Powered Fashion Technology
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Find Your Perfect
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Color Match
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                Revolutionary AI technology that analyzes your skin tone and
                suggests the most flattering colors. Try on outfits virtually
                before you buy.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-lg">
                  <Link to="/auth">
                    Try Now - It's Free
                    <Zap className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/gallery">View Gallery</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">98%</div>
                  <div className="text-sm text-muted-foreground">Match Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-coral">1000+</div>
                  <div className="text-sm text-muted-foreground">Outfits</div>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1738864827496-943388cef2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjB3b21hbiUyMGNvbG9yZnVsJTIwZHJlc3N8ZW58MXx8fHwxNzcxODI3NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fashion Model"
                  className="w-full h-[600px] object-cover"
                />
                {/* Floating Cards */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute top-8 left-8 bg-white p-4 rounded-2xl shadow-xl"
                >
                  <div className="text-sm font-medium mb-2">Skin Tone Detected</div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#F5D5B5]"></div>
                    <div className="text-xs text-muted-foreground">
                      Warm Undertone<br />Spring Type
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute bottom-8 right-8 bg-white p-4 rounded-2xl shadow-xl"
                >
                  <div className="text-sm font-medium mb-2">Best Colors</div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#FF6B6B]"></div>
                    <div className="w-8 h-8 rounded-full bg-[#14B8A6]"></div>
                    <div className="w-8 h-8 rounded-full bg-[#F59E0B]"></div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get personalized fashion recommendations in just three simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: "Upload Your Photo",
                description: "Take a selfie or upload a photo. Our AI analyzes your skin tone instantly.",
                color: "text-primary",
                bgColor: "bg-primary/10"
              },
              {
                icon: Palette,
                title: "Get Color Matches",
                description: "Receive personalized color recommendations based on your unique skin tone.",
                color: "text-accent",
                bgColor: "bg-accent/10"
              },
              {
                icon: Sparkles,
                title: "Try On Virtually",
                description: "See how different outfits look on you with AI-powered virtual try-on.",
                color: "text-coral",
                bgColor: "bg-coral/10"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-secondary to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose Our Platform?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Accurate AI Technology",
                    description: "Advanced algorithms trained on thousands of skin tone samples"
                  },
                  {
                    icon: Heart,
                    title: "Save Your Favorites",
                    description: "Build your personal wardrobe collection"
                  },
                  {
                    icon: Zap,
                    title: "Instant Results",
                    description: "Get recommendations in seconds, not hours"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{benefit.title}</h4>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1678723357379-d87f2a0ec8ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBvdXRmaXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4Mjc2MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Elegant Fashion"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Discover Your Perfect Colors?
            </h2>
            <p className="text-lg text-white/90">
              Join thousands of fashion-forward individuals who've transformed their style
            </p>
            <Button asChild size="lg" variant="secondary" className="shadow-xl">
              <Link to="/auth">
                Start Your Free Trial
                <Sparkles className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-muted-foreground">
            <p>© 2026 AI Virtual Trial Room. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
