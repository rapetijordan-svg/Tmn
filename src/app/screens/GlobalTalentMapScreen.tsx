import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, MapPin, Users, TrendingUp, Globe, Zap } from "lucide-react";
import { motion } from "motion/react";

interface CityData {
  name: string;
  country: string;
  providers: number;
  middlemen: number;
  activeJobs: number;
  avgEarnings: number;
  topService: string;
  growth: number;
}

export function GlobalTalentMapScreen() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const cities: CityData[] = [
    {
      name: "Johannesburg",
      country: "South Africa",
      providers: 1247,
      middlemen: 342,
      activeJobs: 89,
      avgEarnings: 3500,
      topService: "Cleaning",
      growth: 23,
    },
    {
      name: "Cape Town",
      country: "South Africa",
      providers: 892,
      middlemen: 234,
      activeJobs: 67,
      avgEarnings: 3200,
      topService: "Plumbing",
      growth: 18,
    },
    {
      name: "Durban",
      country: "South Africa",
      providers: 534,
      middlemen: 156,
      activeJobs: 45,
      avgEarnings: 2800,
      topService: "Electrical",
      growth: 15,
    },
    {
      name: "Pretoria",
      country: "South Africa",
      providers: 423,
      middlemen: 128,
      activeJobs: 34,
      avgEarnings: 2600,
      topService: "Gardening",
      growth: 12,
    },
    {
      name: "Nairobi",
      country: "Kenya",
      providers: 678,
      middlemen: 189,
      activeJobs: 56,
      avgEarnings: 2400,
      topService: "Construction",
      growth: 28,
    },
    {
      name: "Lagos",
      country: "Nigeria",
      providers: 1534,
      middlemen: 445,
      activeJobs: 123,
      avgEarnings: 2900,
      topService: "Repairs",
      growth: 35,
    },
  ];

  const globalStats = {
    totalProviders: cities.reduce((sum, city) => sum + city.providers, 0),
    totalMiddlemen: cities.reduce((sum, city) => sum + city.middlemen, 0),
    activeJobs: cities.reduce((sum, city) => sum + city.activeJobs, 0),
    avgGrowth: Math.round(cities.reduce((sum, city) => sum + city.growth, 0) / cities.length),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate("/app")} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Global Talent Map</h1>
            <p className="text-sm text-white/80">Worldwide service network</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Global Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-gradient-to-br from-primary to-blue-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <p className="text-sm text-white/80">Providers</p>
            </div>
            <p className="text-3xl font-bold">{globalStats.totalProviders.toLocaleString()}</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-accent to-green-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-5 h-5" />
              <p className="text-sm text-white/80">Middlemen</p>
            </div>
            <p className="text-3xl font-bold">{globalStats.totalMiddlemen.toLocaleString()}</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5" />
              <p className="text-sm text-white/80">Active Jobs</p>
            </div>
            <p className="text-3xl font-bold">{globalStats.activeJobs}</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-orange-500 to-red-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <p className="text-sm text-white/80">Avg. Growth</p>
            </div>
            <p className="text-3xl font-bold">+{globalStats.avgGrowth}%</p>
          </Card>
        </div>

        {/* Map Placeholder */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="aspect-video bg-white rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
            <div className="relative text-center">
              <Globe className="w-16 h-16 text-primary mx-auto mb-3" />
              <p className="text-lg font-bold text-primary">Interactive Global Map</p>
              <p className="text-sm text-muted-foreground">Select a city below to view details</p>
            </div>

            {/* Map Markers */}
            {cities.slice(0, 4).map((city, idx) => (
              <motion.div
                key={city.name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="absolute"
                style={{
                  top: `${20 + idx * 15}%`,
                  left: `${25 + idx * 12}%`,
                }}
              >
                <div className="relative group cursor-pointer" onClick={() => setSelectedRegion(city.name)}>
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white px-2 py-1 rounded shadow-lg whitespace-nowrap text-xs">
                      {city.name}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Cities List */}
        <div>
          <h2 className="font-bold text-lg mb-4">Service Hubs</h2>
          <div className="space-y-3">
            {cities.map((city, idx) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card
                  className={`p-4 hover:shadow-md transition-all cursor-pointer ${
                    selectedRegion === city.name ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedRegion(selectedRegion === city.name ? null : city.name)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold">{city.name}</h3>
                        <p className="text-sm text-muted-foreground">{city.country}</p>
                      </div>
                    </div>
                    <Badge className="bg-accent text-white">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{city.growth}%
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Providers:</span>
                      <span className="font-bold">{city.providers}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Middlemen:</span>
                      <span className="font-bold">{city.middlemen}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Active Jobs:</span>
                      <span className="font-bold">{city.activeJobs}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Top Service:</span>
                      <span className="font-bold">{city.topService}</span>
                    </div>
                  </div>

                  {selectedRegion === city.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-muted-foreground">Average Monthly Earnings</p>
                        <p className="text-lg font-bold text-accent">R{city.avgEarnings}</p>
                      </div>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                        Explore {city.name}
                      </Button>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Expansion Opportunity */}
        <Card className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
          <div className="flex items-start gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Expand Your Reach</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Connect with providers and clients in new cities to increase your earning potential.
              </p>
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                Join New Markets
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
