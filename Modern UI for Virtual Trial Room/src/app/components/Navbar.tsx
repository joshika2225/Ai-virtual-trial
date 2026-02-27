import { Link, useLocation } from "react-router";
import { Heart, User, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

export function Navbar() {
  const location = useLocation();
  const isLanding = location.pathname === "/";
  const isAuth = location.pathname === "/auth";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-foreground">AI Virtual Trial</span>
              <span className="text-xs text-muted-foreground -mt-1">Color Match Engine</span>
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            {!isLanding && !isAuth && (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/gallery">Gallery</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild className="relative">
                  <Link to="/favorites">
                    <Heart className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/profile">
                    <User className="w-4 h-4" />
                  </Link>
                </Button>
              </>
            )}
            {isLanding && (
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link to="/auth">Get Started</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
