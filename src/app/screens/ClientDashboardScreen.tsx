import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Plus, Sparkles, MapPin, DollarSign, Clock, Star, Zap, Shield, Search } from "lucide-react";
import { motion } from "motion/react";

interface ProviderMatch {
  id: string;
  name: string;
  service: string;
  rating: number;
  reviews: number;
  experience: string;
  estimatedPrice: number;
  availability: string;
  location: string;
  matchScore: number;
  verified: boolean;
  instantAvailable: boolean;
}

export function ClientDashboardScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const providerMatches: ProviderMatch[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      service: "Professional Cleaning",
      rating: 4.9,
      reviews: 234,
      experience: "8 years",
      estimatedPrice: 250,
      availability: "Available today",
      location: "Sandton, 2.3 km",
      matchScore: 98,
      verified: true,
      instantAvailable: true,
    },
    {
      id: "2",
      name: "Marcus Chen",
      service: "Plumbing Expert",
      rating: 4.8,
      reviews: 189,
      experience: "6 years",
      estimatedPrice: 500,
      availability: "Tomorrow 9 AM",
      location: "Durban, 5.1 km",
      matchScore: 95,
      verified: true,
      instantAvailable: false,
    },
    {
      id: "3",
      name: "Amara Okafor",
      service: "Electrical Services",
      rating: 4.9,
      reviews: 312,
      experience: "10 years",
      estimatedPrice: 400,
      availability: "Available now",
      location: "Cape Town, 1.8 km",
      matchScore: 92,
      verified: true,
      instantAvailable: true,
    },
  ];

  const activeJobs = [
    { id: "1", title: "Office Deep Cleaning", status: "In Progress", provider: "Sarah Johnson" },
    { id: "2", title: "Kitchen Plumbing Repair", status: "Pending", provider: "Marcus Chen" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">Find Services</h1>
              <p className="text-sm text-muted-foreground">AI-matched providers for your needs</p>
            </div>
            <Avatar className="w-10 h-10 bg-primary">
              <AvatarFallback className="bg-primary text-white">JD</AvatarFallback>
            </Avatar>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What service do you need?"
              className="pl-10 h-12"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Post Job Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={() => navigate("/app/client/post-job")}
            className="w-full h-16 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white shadow-lg"
          >
            <Plus className="w-6 h-6 mr-2" />
            <div className="text-left">
              <div className="font-bold">Post a New Job</div>
              <div className="text-xs text-white/80">AI will help you find the perfect provider</div>
            </div>
          </Button>
        </motion.div>

        {/* Active Jobs */}
        {activeJobs.length > 0 && (
          <div>
            <h2 className="font-bold text-lg mb-3">Active Jobs</h2>
            <div className="space-y-3">
              {activeJobs.map((job) => (
                <Card key={job.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{job.title}</p>
                      <p className="text-sm text-muted-foreground">{job.provider}</p>
                    </div>
                    <Badge className={job.status === "In Progress" ? "bg-accent" : "bg-orange-500"}>
                      {job.status}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Instant Service Mode */}
        <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
          <div className="flex items-start gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold mb-1">Instant Service Mode</h3>
              <p className="text-sm text-muted-foreground mb-3">Get connected with available providers nearby within minutes</p>
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                Find Now
              </Button>
            </div>
          </div>
        </Card>

        {/* AI Recommended Providers */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg">AI Recommended for You</h2>
          </div>

          <div className="space-y-4">
            {providerMatches.map((provider, idx) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-4 hover:shadow-lg transition-all cursor-pointer" onClick={() => navigate(`/app/provider/${provider.id}`)}>
                  <div className="flex gap-4">
                    <Avatar className="w-16 h-16 bg-primary flex-shrink-0">
                      <AvatarFallback className="bg-primary text-white text-lg">
                        {provider.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold truncate">{provider.name}</h3>
                            {provider.verified && (
                              <Shield className="w-4 h-4 text-accent flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{provider.service}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-2">
                          <Badge className="bg-gradient-to-r from-accent to-green-600 text-white border-0">
                            {provider.matchScore}% Match
                          </Badge>
                          {provider.instantAvailable && (
                            <Badge className="bg-orange-500 text-white text-xs">
                              <Zap className="w-3 h-3 mr-1" />
                              Instant
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-3 text-sm flex-wrap">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{provider.rating}</span>
                          <span className="text-muted-foreground">({provider.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{provider.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-primary" />
                            <span className="font-bold text-primary">R{provider.estimatedPrice}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{provider.availability}</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Connect
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Indicator */}
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            <div className="flex-1">
              <h3 className="font-bold mb-1">Secure Escrow Protection</h3>
              <p className="text-sm text-muted-foreground">All payments are held securely until work is completed to your satisfaction</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
