import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Upload, Camera, Image as ImageIcon, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function UploadPhotoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = () => {
    setIsUploading(true);
    // Simulate AI processing
    setTimeout(() => {
      navigate("/skin-tone-result", { state: { photoUrl: preview } });
    }, 2500);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-12 bg-gradient-to-br from-purple-50 via-white to-teal-50">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Upload Your Photo
          </h1>
          <p className="text-muted-foreground text-lg">
            Take a clear photo or upload an existing one for skin tone analysis
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-8 shadow-xl">
            {!preview ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-2xl p-12 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Drop your photo here, or browse
                </h3>
                <p className="text-muted-foreground mb-6">
                  Supports: JPG, PNG, WebP (max 10MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-[400px] object-cover"
                  />
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
                        <p className="text-lg">Analyzing skin tone...</p>
                        <p className="text-sm text-white/70 mt-2">
                          This may take a few seconds
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {!isUploading && (
                  <div className="flex gap-4">
                    <Button
                      onClick={() => {
                        setFile(null);
                        setPreview(null);
                      }}
                      variant="outline"
                      className="flex-1"
                    >
                      Choose Another Photo
                    </Button>
                    <Button
                      onClick={handleAnalyze}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Analyze Skin Tone
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Camera,
              title: "Good Lighting",
              description: "Use natural daylight for best results"
            },
            {
              icon: ImageIcon,
              title: "Clear Face",
              description: "Ensure your face is clearly visible"
            },
            {
              icon: CheckCircle2,
              title: "Natural Look",
              description: "Minimal makeup for accurate analysis"
            }
          ].map((tip, index) => (
            <Card key={index} className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                <tip.icon className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">{tip.title}</h4>
              <p className="text-sm text-muted-foreground">{tip.description}</p>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
