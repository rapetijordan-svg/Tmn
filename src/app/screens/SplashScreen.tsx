import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Network, Zap, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

export function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary to-blue-900 flex items-center justify-center p-4 overflow-hidden">
      <div className="max-w-md w-full text-center space-y-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="flex justify-center">
            <motion.div
              initial={{ rotate: -180 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl"
            >
              <Network className="w-20 h-20 text-white" />
            </motion.div>
          </div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-bold text-white"
          >
            The Middleman Network
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-white/90 font-medium"
          >
            Turn Connections Into Commissions
          </motion.p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 py-4"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/10 p-3 rounded-xl">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-white/80">AI Matching</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/10 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-white/80">Track Earnings</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/10 p-3 rounded-xl">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-white/80">Build Network</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4 pt-4"
        >
          <Button
            onClick={() => navigate("/onboarding")}
            className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-white shadow-lg"
          >
            Sign Up
          </Button>
          <Button
            onClick={() => navigate("/role-selection")}
            variant="outline"
            className="w-full h-14 text-lg bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 backdrop-blur-sm"
          >
            Log In
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-white/70 pt-4"
        >
          Join thousands of middlemen earning commissions daily
        </motion.p>
      </div>
    </div>
  );
}