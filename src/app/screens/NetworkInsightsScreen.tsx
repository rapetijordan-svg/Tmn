import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ArrowLeft, Network, TrendingUp, Users, Star, Zap, Target } from "lucide-react";
import { motion } from "motion/react";

interface Connection {
  id: string;
  type: "client" | "provider" | "middleman";
  name: string;
  successfulDeals: number;
  totalValue: number;
  successRate: number;
  lastDeal: string;
  strength: "strong" | "medium" | "new";
}

interface TopPerformer {
  id: string;
  name: string;
  role: "provider" | "middleman";
  totalDeals: number;
  successRate: number;
  avgRating: number;
  totalEarnings: number;
}

export function NetworkInsightsScreen() {
  const navigate = useNavigate();
  const [view, setView] = useState<"connections" | "performers">("connections");

  const connections: Connection[] = [
    {
      id: "1",
      type: "provider",
      name: "CleanPro Services",
      successfulDeals: 24,
      totalValue: 18500,
      successRate: 96,
      lastDeal: "2 days ago",
      strength: "strong",
    },
    {
      id: "2",
      type: "client",
      name: "Tech Startup Inc",
      successfulDeals: 12,
      totalValue: 32000,
      successRate: 100,
      lastDeal: "1 week ago",
      strength: "strong",
    },
    {
      id: "3",
      type: "middleman",
      name: "Sarah Martinez",
      successfulDeals: 18,
      totalValue: 15000,
      successRate: 94,
      lastDeal: "3 days ago",
      strength: "strong",
    },
    {
      id: "4",
      type: "provider",
      name: "Durban Plumbers",
      successfulDeals: 8,
      totalValue: 12000,
      successRate: 88,
      lastDeal: "1 week ago",
      strength: "medium",
    },
    {
      id: "5",
      type: "client",
      name: "Maria Santos",
      successfulDeals: 3,
      totalValue: 4500,
      successRate: 100,
      lastDeal: "2 weeks ago",
      strength: "new",
    },
  ];

  const topPerformers: TopPerformer[] = [
    {
      id: "1",
      name: "Marcus Chen",
      role: "provider",
      totalDeals: 187,
      successRate: 98,
      avgRating: 4.9,
      totalEarnings: 142000,
    },
    {
      id: "2",
      name: "Sarah Johnson",
      role: "middleman",
      totalDeals: 234,
      successRate: 96,
      avgRating: 4.8,
      totalEarnings: 89000,
    },
    {
      id: "3",
      name: "Amara Okafor",
      role: "provider",
      totalDeals: 156,
      successRate: 97,
      avgRating: 4.9,
      totalEarnings: 128000,
    },
  ];

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "strong":
        return "bg-accent";
      case "medium":
        return "bg-blue-500";
      default:
        return "bg-gray-400";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "provider":
        return "P";
      case "client":
        return "C";
      default:
        return "M";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "provider":
        return "bg-primary";
      case "client":
        return "bg-purple-500";
      default:
        return "bg-accent";
    }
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
            <h1 className="text-xl font-bold">Network Insights</h1>
            <p className="text-sm text-white/80">AI-powered connection intelligence</p>
          </div>
        </div>

        <Tabs value={view} onValueChange={(v) => setView(v as any)} className="w-full">
          <TabsList className="w-full bg-white/10">
            <TabsTrigger value="connections" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              My Network
            </TabsTrigger>
            <TabsTrigger value="performers" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              Top Performers
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Network Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 bg-gradient-to-br from-primary to-blue-600 text-white">
            <Network className="w-5 h-5 mb-2" />
            <p className="text-2xl font-bold">{connections.length}</p>
            <p className="text-xs text-white/80">Connections</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-accent to-green-600 text-white">
            <TrendingUp className="w-5 h-5 mb-2" />
            <p className="text-2xl font-bold">94%</p>
            <p className="text-xs text-white/80">Success Rate</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <Zap className="w-5 h-5 mb-2" />
            <p className="text-2xl font-bold">65</p>
            <p className="text-xs text-white/80">Total Deals</p>
          </Card>
        </div>

        {view === "connections" ? (
          <div>
            {/* Connection Strength Filter */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              <Badge className="bg-accent text-white">Strong (3)</Badge>
              <Badge className="bg-blue-500 text-white">Medium (1)</Badge>
              <Badge className="bg-gray-400 text-white">New (1)</Badge>
            </div>

            {/* Connections List */}
            <div className="space-y-3">
              {connections.map((connection, idx) => (
                <motion.div
                  key={connection.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <Avatar className={`w-12 h-12 ${getTypeColor(connection.type)} flex-shrink-0`}>
                        <AvatarFallback className={`${getTypeColor(connection.type)} text-white font-bold`}>
                          {getTypeIcon(connection.type)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold truncate">{connection.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{connection.type}</p>
                          </div>
                          <Badge className={`${getStrengthColor(connection.strength)} text-white text-xs`}>
                            {connection.strength === "strong" ? "Strong" : connection.strength === "medium" ? "Medium" : "New"}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs">Successful Deals</p>
                            <p className="font-bold">{connection.successfulDeals}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Total Value</p>
                            <p className="font-bold text-primary">R{connection.totalValue.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Success Rate</p>
                            <p className="font-bold text-accent">{connection.successRate}%</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Last Deal</p>
                            <p className="font-bold">{connection.lastDeal}</p>
                          </div>
                        </div>

                        <Button size="sm" variant="outline" className="w-full">
                          <Target className="w-4 h-4 mr-2" />
                          Quick Connect
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* AI Recommendation */}
            <Card className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 mt-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary p-2 rounded-lg">
                  <Network className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">AI Recommendation</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    CleanPro Services has a 96% success rate with you. Consider them for your next cleaning project.
                  </p>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Connect Now
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div>
            <div className="space-y-4">
              {topPerformers.map((performer, idx) => (
                <motion.div
                  key={performer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <Avatar className="w-16 h-16 bg-primary">
                          <AvatarFallback className="bg-primary text-white text-lg font-bold">
                            {performer.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        {idx === 0 && (
                          <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-1">
                            <Star className="w-4 h-4 text-white fill-white" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold">{performer.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{performer.role}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-bold">{performer.avgRating}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs">Total Deals</p>
                            <p className="font-bold">{performer.totalDeals}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Success Rate</p>
                            <p className="font-bold text-accent">{performer.successRate}%</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-muted-foreground text-xs">Total Earnings</p>
                            <p className="font-bold text-primary text-lg">R{performer.totalEarnings.toLocaleString()}</p>
                          </div>
                        </div>

                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                          Add to Network
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
