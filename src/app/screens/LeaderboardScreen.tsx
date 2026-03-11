import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Trophy, Award, Star, TrendingUp, Crown, Zap, Target } from "lucide-react";
import { motion } from "motion/react";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: typeof Trophy;
  color: string;
  earned: boolean;
  progress?: number;
  total?: number;
}

interface LeaderboardEntry {
  id: string;
  name: string;
  earnings: number;
  deals: number;
  rank: number;
  change: number; // position change from last period
  achievements: number;
}

export function LeaderboardScreen() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const achievements: Achievement[] = [
    {
      id: "1",
      name: "Top Connector",
      description: "Complete 50 successful matches",
      icon: Trophy,
      color: "bg-yellow-500",
      earned: true,
      progress: 50,
      total: 50,
    },
    {
      id: "2",
      name: "High Commission Leader",
      description: "Earn R10,000 in a single month",
      icon: Crown,
      color: "bg-purple-500",
      earned: true,
      progress: 10000,
      total: 10000,
    },
    {
      id: "3",
      name: "Fast Closer",
      description: "Close 10 deals in 24 hours",
      icon: Zap,
      color: "bg-accent",
      earned: true,
      progress: 10,
      total: 10,
    },
    {
      id: "4",
      name: "Rising Star",
      description: "Reach top 10 on leaderboard",
      icon: Star,
      color: "bg-orange-500",
      earned: true,
      progress: 1,
      total: 1,
    },
    {
      id: "5",
      name: "Network Builder",
      description: "Connect with 100 providers",
      icon: Target,
      color: "bg-blue-500",
      earned: false,
      progress: 67,
      total: 100,
    },
    {
      id: "6",
      name: "Million Maker",
      description: "Generate R1,000,000 in total commissions",
      icon: Award,
      color: "bg-pink-500",
      earned: false,
      progress: 450000,
      total: 1000000,
    },
  ];

  const leaderboard: LeaderboardEntry[] = [
    { id: "1", name: "Tyreece M", earnings: 12500, deals: 34, rank: 1, change: 2, achievements: 4 },
    { id: "2", name: "Sarah L", earnings: 11800, deals: 31, rank: 2, change: -1, achievements: 5 },
    { id: "3", name: "David K", earnings: 10900, deals: 29, rank: 3, change: 0, achievements: 3 },
    { id: "4", name: "Lisa M", earnings: 9500, deals: 26, rank: 4, change: 1, achievements: 4 },
    { id: "5", name: "James R", earnings: 8700, deals: 24, rank: 5, change: -2, achievements: 2 },
    { id: "6", name: "Emma T", earnings: 7800, deals: 21, rank: 6, change: 3, achievements: 3 },
    { id: "7", name: "Michael B", earnings: 7200, deals: 19, rank: 7, change: 0, achievements: 2 },
    { id: "8", name: "Sophie W", earnings: 6500, deals: 17, rank: 8, change: -1, achievements: 4 },
    { id: "9", name: "Chris P", earnings: 5900, deals: 15, rank: 9, change: 2, achievements: 1 },
    { id: "10", name: "Anna D", earnings: 5200, deals: 14, rank: 10, change: -1, achievements: 3 },
  ];

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-br from-yellow-400 to-yellow-600";
    if (rank === 2) return "bg-gradient-to-br from-gray-300 to-gray-400";
    if (rank === 3) return "bg-gradient-to-br from-orange-400 to-orange-600";
    return "bg-primary";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate("/app")} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Leaderboard</h1>
            <p className="text-sm text-white/80">Compete & Earn Achievements</p>
          </div>
        </div>

        <Tabs value={period} onValueChange={(v) => setPeriod(v as "weekly" | "monthly")} className="w-full">
          <TabsList className="w-full bg-white/10">
            <TabsTrigger value="weekly" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              Weekly
            </TabsTrigger>
            <TabsTrigger value="monthly" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              Monthly
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* My Achievements */}
        <div>
          <h2 className="font-bold text-lg mb-4">My Achievements</h2>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, idx) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setSelectedAchievement(achievement)}
                  className="cursor-pointer"
                >
                  <Card className={`p-4 text-center ${achievement.earned ? "" : "opacity-50"} hover:shadow-lg transition-all`}>
                    <div className={`${achievement.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs font-medium line-clamp-2">{achievement.name}</p>
                    {!achievement.earned && achievement.progress !== undefined && (
                      <div className="mt-2">
                        <div className="bg-gray-200 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`${achievement.color} h-full transition-all`}
                            style={{ width: `${(achievement.progress / (achievement.total || 1)) * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {achievement.progress}/{achievement.total}
                        </p>
                      </div>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-2 items-end mb-6">
          {/* 2nd Place */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-3 text-center bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="relative inline-block mb-2">
                <Avatar className="w-12 h-12 mx-auto bg-gray-400">
                  <AvatarFallback className="bg-gray-400 text-white font-bold">{leaderboard[1].name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  2
                </div>
              </div>
              <p className="font-bold text-xs">{leaderboard[1].name}</p>
              <p className="text-xs text-muted-foreground">R{leaderboard[1].earnings}</p>
            </Card>
          </motion.div>

          {/* 1st Place */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-4 text-center bg-gradient-to-br from-yellow-100 to-yellow-200 relative">
              <Crown className="w-6 h-6 text-yellow-600 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <div className="relative inline-block mb-2">
                <Avatar className="w-16 h-16 mx-auto bg-yellow-500 ring-4 ring-yellow-400">
                  <AvatarFallback className="bg-yellow-500 text-white font-bold text-lg">{leaderboard[0].name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  1
                </div>
              </div>
              <p className="font-bold">{leaderboard[0].name}</p>
              <p className="text-sm text-yellow-700 font-semibold">R{leaderboard[0].earnings}</p>
            </Card>
          </motion.div>

          {/* 3rd Place */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="p-3 text-center bg-gradient-to-br from-orange-100 to-orange-200">
              <div className="relative inline-block mb-2">
                <Avatar className="w-12 h-12 mx-auto bg-orange-500">
                  <AvatarFallback className="bg-orange-500 text-white font-bold">{leaderboard[2].name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  3
                </div>
              </div>
              <p className="font-bold text-xs">{leaderboard[2].name}</p>
              <p className="text-xs text-muted-foreground">R{leaderboard[2].earnings}</p>
            </Card>
          </motion.div>
        </div>

        {/* Full Leaderboard */}
        <div>
          <h2 className="font-bold text-lg mb-4">Top Middlemen</h2>
          <div className="space-y-2">
            {leaderboard.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className={`p-4 ${entry.rank === 1 ? "ring-2 ring-yellow-500" : ""} hover:shadow-md transition-shadow cursor-pointer`}>
                  <div className="flex items-center gap-4">
                    <div className={`${getRankBadgeColor(entry.rank)} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
                      {entry.rank}
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary text-white">{entry.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold truncate">{entry.name}</p>
                        {entry.rank === 1 && <Crown className="w-4 h-4 text-yellow-600 flex-shrink-0" />}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{entry.deals} deals</span>
                        <span>•</span>
                        <span>{entry.achievements} badges</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-primary">R{entry.earnings}</p>
                      <div className="flex items-center gap-1 justify-end">
                        {entry.change > 0 ? (
                          <TrendingUp className="w-3 h-3 text-accent" />
                        ) : entry.change < 0 ? (
                          <TrendingUp className="w-3 h-3 text-red-500 rotate-180" />
                        ) : null}
                        <span className={`text-xs ${entry.change > 0 ? "text-accent" : entry.change < 0 ? "text-red-500" : "text-muted-foreground"}`}>
                          {entry.change > 0 ? `+${entry.change}` : entry.change < 0 ? entry.change : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Detail Modal */}
      {selectedAchievement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedAchievement(null)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-sm w-full text-center"
          >
            <div className={`${selectedAchievement.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4`}>
              <selectedAchievement.icon className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-bold text-xl mb-2">{selectedAchievement.name}</h3>
            <p className="text-muted-foreground mb-4">{selectedAchievement.description}</p>
            {selectedAchievement.earned ? (
              <Badge className="bg-accent text-white">
                <Award className="w-4 h-4 mr-1" />
                Earned!
              </Badge>
            ) : (
              <div>
                <div className="bg-gray-200 h-2 rounded-full overflow-hidden mb-2">
                  <div
                    className={`${selectedAchievement.color} h-full transition-all`}
                    style={{ width: `${((selectedAchievement.progress || 0) / (selectedAchievement.total || 1)) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedAchievement.progress} / {selectedAchievement.total}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
