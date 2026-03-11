import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Network, Globe, Zap, Shield, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slides = [
  {
    icon: Network,
    title: "Welcome to The Middleman Network",
    description: "Turn your connections into commissions. Join the global marketplace connecting clients, providers, and brokers.",
    color: "from-primary to-blue-600",
  },
  {
    icon: Globe,
    title: "Connect Globally",
    description: "Access services worldwide. Work with verified providers and trusted middlemen from anywhere.",
    color: "from-accent to-green-600",
  },
  {
    icon: Zap,
    title: "AI-Powered Matching",
    description: "Our AI recommends the best connections based on skills, location, ratings, and past success.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: Shield,
    title: "Secure & Verified",
    description: "Every transaction is protected with escrow payments. All users are verified for trust and safety.",
    color: "from-orange-500 to-red-600",
  },
];

export function OnboardingScreen() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/role-selection");
    }
  };

  const handleSkip = () => {
    navigate("/role-selection");
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center space-y-6"
            >
              <div className="flex justify-center">
                <div className={`bg-gradient-to-br ${slide.color} p-8 rounded-3xl shadow-lg`}>
                  <Icon className="w-20 h-20 text-white" />
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-foreground">{slide.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{slide.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-6 space-y-4">
        {/* Progress Indicators */}
        <div className="flex gap-2 justify-center mb-6">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? "w-8 bg-primary" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          {currentSlide < slides.length - 1 && (
            <Button onClick={handleSkip} variant="outline" className="flex-1 h-12">
              Skip
            </Button>
          )}
          <Button onClick={handleNext} className="flex-1 h-12 bg-primary hover:bg-primary/90">
            {currentSlide < slides.length - 1 ? "Next" : "Get Started"}
          </Button>
        </div>
      </div>
    </div>
  );
}
