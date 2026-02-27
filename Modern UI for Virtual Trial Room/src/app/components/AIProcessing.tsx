import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface AIProcessingProps {
  message?: string;
  subMessage?: string;
}

export function AIProcessing({ 
  message = "Processing...", 
  subMessage = "This may take a few seconds" 
}: AIProcessingProps) {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Animated Sparkles */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 3, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="mb-6"
      >
        <div className="relative">
          <Sparkles className="w-16 h-16 text-primary" />
          {/* Orbiting dots */}
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-3 h-3 bg-accent rounded-full"
              animate={{
                x: [
                  Math.cos((angle * Math.PI) / 180) * 40,
                  Math.cos(((angle + 360) * Math.PI) / 180) * 40,
                ],
                y: [
                  Math.sin((angle * Math.PI) / 180) * 40,
                  Math.sin(((angle + 360) * Math.PI) / 180) * 40,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.2,
              }}
              style={{ marginLeft: -6, marginTop: -6 }}
            />
          ))}
        </div>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-64 h-2 bg-secondary rounded-full overflow-hidden mb-4">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-accent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ width: "50%" }}
        />
      </div>

      {/* Messages */}
      <motion.p
        className="text-lg font-medium mb-2"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {message}
      </motion.p>
      <p className="text-sm text-muted-foreground">{subMessage}</p>
    </div>
  );
}
