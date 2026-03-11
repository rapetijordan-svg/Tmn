import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Search, Filter, Star, MapPin, DollarSign, Shield } from "lucide-react";
import { motion } from "motion/react";

interface Provider {
  id: string;
  name: string;
  service: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  location: string;
  verified: boolean;
  available: boolean;
}

export function ClientBrowseScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const providers: Provider[] = [
    {
      id: "1",
      name: "CleanPro Services",
      service: "Professional Cleaning",
      rating: 4.9,
      reviews: 234,
      hourlyRate: 150,
      location: "Sandton",
      verified: true,
      available: true,
    },
    {
      id: "2",
      name: "Marcus Chen",
      service: "Plumbing Expert",
      rating: 4.8,
      reviews: 189,
      hourlyRate: 250,
      location: "Durban",
      verified: true,
      available: true,
    },
    {
      id: "3",
      name: "Electrical Masters",
      service: "Electrical Services",
      rating: 4.9,
      reviews: 312,
      hourlyRate: 200,
      location: "Cape Town",
      verified: true,
      available: false,
    },
    {
      id: "4",
      name: "Garden Experts",
      service: "Landscaping & Gardening",
      rating: 4.7,
      reviews: 156,
      hourlyRate: 120,
      location: "Pretoria",
      verified: true,
      available: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Browse Providers</h1>
          
          {/* Search Bar */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by service or location..."
              className="pl-10 h-12"
            />
          </div>

          <Button variant="outline" className="w-full" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-4">
        {providers.map((provider, idx) => (
          <motion.div
            key={provider.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card 
              className="p-4 hover:shadow-lg transition-all cursor-pointer"
              onClick={() => navigate(`/app/client/provider/${provider.id}`)}
            >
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
                    {provider.available && (
                      <Badge className="bg-accent text-white flex-shrink-0 ml-2">Available</Badge>
                    )}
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
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-primary" />
                      <span className="font-bold text-primary">R{provider.hourlyRate}/hr</span>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      View Profile
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
