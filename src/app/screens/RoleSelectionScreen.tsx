import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Users, Briefcase, Search } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";

export function RoleSelectionScreen() {
  const navigate = useNavigate();

  const roles = [
    {
      icon: Users,
      title: "Middleman",
      subtitle: "Micro-Broker",
      description: "Connect clients with service providers and earn commissions on every successful match",
      color: "from-primary to-blue-600",
      path: "/app/middleman",
      features: ["Earn commissions", "AI opportunities", "Global network"],
    },
    {
      icon: Search,
      title: "Find Services",
      subtitle: "Client",
      description: "Post jobs and get matched with verified service providers using AI recommendations",
      color: "from-purple-500 to-pink-600",
      path: "/app/client",
      features: ["AI matching", "Secure escrow", "Quality providers"],
    },
    {
      icon: Briefcase,
      title: "Offer Services",
      subtitle: "Service Provider",
      description: "Showcase your skills, get job opportunities, and build your reputation globally",
      color: "from-accent to-green-600",
      path: "/app/provider",
      features: ["Get job offers", "Build reputation", "Grow business"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-2"
        >
          <h1 className="text-4xl font-bold text-primary">Choose Your Role</h1>
          <p className="text-lg text-muted-foreground">
            How would you like to use The Middleman Network?
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, idx) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={role.title}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary h-full flex flex-col"
                  onClick={() => navigate(role.path)}
                >
                  <div className="space-y-4 flex-1">
                    <div className={`bg-gradient-to-br ${role.color} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{role.title}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{role.subtitle}</p>
                      <p className="text-sm text-muted-foreground">
                        {role.description}
                      </p>
                    </div>
                    <div className="space-y-2 pt-2">
                      {role.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${role.color}`} />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className={`w-full mt-4 bg-gradient-to-r ${role.color} hover:opacity-90 text-white`}>
                    Continue as {role.subtitle}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <button
            onClick={() => navigate("/")}
            className="text-sm text-muted-foreground hover:text-primary"
          >
            ← Back to login
          </button>
        </motion.div>
      </div>
    </div>
  );
}