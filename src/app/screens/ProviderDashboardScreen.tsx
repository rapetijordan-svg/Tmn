import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Switch } from "../components/ui/switch";
import { Sparkles, Star, Shield, CheckCircle, MapPin, DollarSign, Clock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface JobOpportunity {
  id: string;
  title: string;
  client: string;
  location: string;
  budget: number;
  deadline: string;
  matchScore: number;
  urgent: boolean;
  middleman?: string;
}

export function ProviderDashboardScreen() {
  const navigate = useNavigate();
  const [isAvailable, setIsAvailable] = useState(true);

  const jobOpportunities: JobOpportunity[] = [
    {
      id: "1",
      title: "Office Deep Cleaning - 500 sqm",
      client: "Tech Startup Inc",
      location: "Sandton, 3.2 km",
      budget: 2500,
      deadline: "Tomorrow",
      matchScore: 98,
      urgent: true,
      middleman: "Sarah M.",
    },
    {
      id: "2",
      title: "Kitchen Plumbing Repair",
      client: "John Martinez",
      location: "Johannesburg, 7.5 km",
      budget: 800,
      deadline: "This week",
      matchScore: 92,
      urgent: false,
    },
    {
      id: "3",
      title: "Electrical Wiring - New Construction",
      client: "BuildCo Projects",
      location: "Midrand, 15 km",
      budget: 5500,
      deadline: "Next week",
      matchScore: 85,
      urgent: false,
      middleman: "Marcus T.",
    },
  ];

  const reputationStats = {
    rating: 4.9,
    totalReviews: 234,
    completedJobs: 187,
    reliabilityScore: 98,
    verified: true,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">My Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage jobs & grow your business</p>
            </div>
            <Avatar className="w-10 h-10 bg-primary">
              <AvatarFallback className="bg-primary text-white">CP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Availability Toggle */}
        <Card className="p-4 bg-gradient-to-r from-accent/10 to-green-500/10 border-accent/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isAvailable ? "bg-accent animate-pulse" : "bg-gray-400"}`} />
              <div>
                <p className="font-bold">
                  {isAvailable ? "Available for Jobs" : "Not Available"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isAvailable ? "Clients can see and book you" : "You won't receive new requests"}
                </p>
              </div>
            </div>
            <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
          </div>
        </Card>

        {/* Reputation Passport */}
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="font-bold text-lg">Reputation Passport</h2>
            {reputationStats.verified && (
              <Badge className="bg-accent text-white">
                <CheckCircle className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-2xl font-bold">{reputationStats.rating}</span>
              </div>
              <p className="text-xs text-muted-foreground">{reputationStats.totalReviews} Reviews</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <p className="text-2xl font-bold text-primary">{reputationStats.completedJobs}</p>
              <p className="text-xs text-muted-foreground">Completed Jobs</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <p className="text-2xl font-bold text-accent">{reputationStats.reliabilityScore}%</p>
              <p className="text-xs text-muted-foreground">Reliability Score</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="flex items-center justify-center gap-1">
                <Shield className="w-5 h-5 text-primary" />
                <CheckCircle className="w-5 h-5 text-accent" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">ID & Skills Verified</p>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full mt-4"
            onClick={() => navigate("/app/provider/profile")}
          >
            View Full Profile
          </Button>
        </Card>

        {/* Earnings Summary */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 bg-gradient-to-br from-accent to-green-600 text-white">
            <p className="text-xs text-white/80 mb-1">This Week</p>
            <p className="text-xl font-bold">R3,250</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <p className="text-xs text-white/80 mb-1">This Month</p>
            <p className="text-xl font-bold">R12,400</p>
          </Card>
          <Card className="p-3 bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <p className="text-xs text-white/80 mb-1">Pending</p>
            <p className="text-xl font-bold">R1,800</p>
          </Card>
        </div>

        {/* AI Recommended Jobs */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg">AI Recommended Jobs</h2>
          </div>

          <div className="space-y-4">
            {jobOpportunities.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-4 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {job.urgent && (
                          <Badge className="bg-orange-500 text-white">Urgent</Badge>
                        )}
                        <Badge className="bg-gradient-to-r from-accent to-green-600 text-white border-0">
                          {job.matchScore}% Match
                        </Badge>
                      </div>
                      <h3 className="font-bold mb-1">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.client}</p>
                      {job.middleman && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Recommended by: {job.middleman}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm flex-wrap">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{job.deadline}</span>
                    </div>
                    <div className="flex items-center gap-1 font-bold text-primary">
                      <DollarSign className="w-4 h-4" />
                      <span>R{job.budget}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-accent hover:bg-accent/90 text-white">
                      Accept Job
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

        {/* Performance Tip */}
        <Card className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <div>
              <h3 className="font-bold mb-1">Grow Your Business</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Providers with verified skills get 3x more bookings. Complete your skill verification to stand out.
              </p>
              <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white">
                Verify Skills
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
