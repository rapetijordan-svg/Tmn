import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Sparkles, MapPin, DollarSign, TrendingUp, Zap, Clock, Target, Users } from "lucide-react";
import { motion } from "motion/react";

interface Opportunity {
  id: string;
  type: "service_request" | "high_value" | "urgent" | "recurring";
  client: string;
  service: string;
  location: string;
  jobValue: number;
  commission: number;
  commissionRate: number;
  matchScore: number;
  timePosted: string;
  urgency: "low" | "medium" | "high";
  suggestedProviders: number;
}

export function MiddlemanOpportunityScreen() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "high_value" | "urgent" | "nearby">("all");

  const opportunities: Opportunity[] = [
    {
      id: "1",
      type: "urgent",
      client: "Tech Startup Inc",
      service: "Office Deep Cleaning",
      location: "Sandton, 3.2 km",
      jobValue: 2500,
      commission: 250,
      commissionRate: 10,
      matchScore: 95,
      timePosted: "15 min ago",
      urgency: "high",
      suggestedProviders: 8,
    },
    {
      id: "2",
      type: "high_value",
      client: "John Martinez",
      service: "Complete Home Renovation",
      location: "Cape Town, 12 km",
      jobValue: 45000,
      commission: 4500,
      commissionRate: 10,
      matchScore: 88,
      timePosted: "2 hours ago",
      urgency: "medium",
      suggestedProviders: 3,
    },
    {
      id: "3",
      type: "recurring",
      client: "Green Gardens Co",
      service: "Weekly Landscaping",
      location: "Pretoria, 5.1 km",
      jobValue: 800,
      commission: 120,
      commissionRate: 15,
      matchScore: 92,
      timePosted: "1 hour ago",
      urgency: "low",
      suggestedProviders: 12,
    },
    {
      id: "4",
      type: "service_request",
      client: "Maria Santos",
      service: "Electrical Wiring",
      location: "Durban, 2.5 km",
      jobValue: 3200,
      commission: 320,
      commissionRate: 10,
      matchScore: 90,
      timePosted: "45 min ago",
      urgency: "medium",
      suggestedProviders: 6,
    },
  ];

  const filteredOpportunities = opportunities.filter((opp) => {
    if (filter === "all") return true;
    if (filter === "high_value") return opp.jobValue >= 10000;
    if (filter === "urgent") return opp.urgency === "high";
    if (filter === "nearby") return parseFloat(opp.location.split(",")[1]) < 5;
    return true;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <Zap className="w-4 h-4" />;
      case "high_value":
        return <TrendingUp className="w-4 h-4" />;
      case "recurring":
        return <Target className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "urgent":
        return <Badge className="bg-orange-500 text-white">Urgent</Badge>;
      case "high_value":
        return <Badge className="bg-purple-500 text-white">High Value</Badge>;
      case "recurring":
        return <Badge className="bg-blue-500 text-white">Recurring</Badge>;
      default:
        return <Badge className="bg-accent text-white">New</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">Opportunities</h1>
              <p className="text-sm text-muted-foreground">AI-recommended earning opportunities</p>
            </div>
            <Avatar className="w-10 h-10 bg-accent">
              <AvatarFallback className="bg-accent text-white">TM</AvatarFallback>
            </Avatar>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              { key: "all", label: "All", icon: Sparkles },
              { key: "high_value", label: "High Value", icon: TrendingUp },
              { key: "urgent", label: "Urgent", icon: Zap },
              { key: "nearby", label: "Nearby", icon: MapPin },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <Button
                  key={f.key}
                  size="sm"
                  variant={filter === f.key ? "default" : "outline"}
                  onClick={() => setFilter(f.key as any)}
                  className={filter === f.key ? "bg-primary" : ""}
                >
                  <Icon className="w-4 h-4 mr-1" />
                  {f.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 bg-gradient-to-br from-accent to-green-600 text-white">
            <p className="text-xs text-white/80 mb-1">Today's Earnings</p>
            <p className="text-xl font-bold">R450</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <p className="text-xs text-white/80 mb-1">Active Deals</p>
            <p className="text-xl font-bold">7</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-orange-500 to-red-600 text-white">
            <p className="text-xs text-white/80 mb-1">Success Rate</p>
            <p className="text-xl font-bold">94%</p>
          </Card>
        </div>

        {/* AI Opportunity Feed */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg">AI Recommended</h2>
            <Badge className="bg-primary text-white">{filteredOpportunities.length}</Badge>
          </div>

          <div className="space-y-4">
            {filteredOpportunities.map((opp, idx) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="p-4 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeBadge(opp.type)}
                        <Badge className="bg-gradient-to-r from-accent to-green-600 text-white border-0">
                          {opp.matchScore}% Match
                        </Badge>
                      </div>
                      <h3 className="font-bold text-lg mb-1">{opp.service}</h3>
                      <p className="text-sm text-muted-foreground">{opp.client}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm flex-wrap">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{opp.timePosted}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{opp.suggestedProviders} matches</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-accent/10 to-green-500/10 rounded-lg mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Your Commission</p>
                      <p className="text-2xl font-bold text-accent">R{opp.commission}</p>
                      <p className="text-xs text-muted-foreground">
                        {opp.commissionRate}% of R{opp.jobValue}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Job Value</p>
                      <p className="text-lg font-bold text-primary">R{opp.jobValue}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => navigate(`/app/opportunity/${opp.id}`)}
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Quick Connect
                    </Button>
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Performance Insight */}
        <Card className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <div>
              <h3 className="font-bold mb-1">Performance Insight</h3>
              <p className="text-sm text-muted-foreground mb-2">
                You're earning 23% more than last week! Keep connecting high-value opportunities.
              </p>
              <Badge className="bg-purple-500 text-white">Top Connector</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}