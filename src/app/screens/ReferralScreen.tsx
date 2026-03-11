import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Share2, Copy, Gift, Users, TrendingUp, Check, DollarSign } from "lucide-react";
import { motion } from "motion/react";

interface Referral {
  id: string;
  name: string;
  status: "active" | "pending";
  earnings: number;
  deals: number;
  joinedDate: string;
  bonus: number;
}

export function ReferralScreen() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const referralCode = "TYREECE2024";
  const referralLink = `https://middlemannetwork.com/join/${referralCode}`;

  const myReferrals: Referral[] = [
    {
      id: "1",
      name: "Lisa M",
      status: "active",
      earnings: 9500,
      deals: 26,
      joinedDate: "2024-02-15",
      bonus: 475,
    },
    {
      id: "2",
      name: "Chris P",
      status: "active",
      earnings: 5900,
      deals: 15,
      joinedDate: "2024-03-01",
      bonus: 295,
    },
    {
      id: "3",
      name: "Anna D",
      status: "active",
      earnings: 5200,
      deals: 14,
      joinedDate: "2024-03-05",
      bonus: 260,
    },
    {
      id: "4",
      name: "Mark T",
      status: "pending",
      earnings: 0,
      deals: 0,
      joinedDate: "2024-03-08",
      bonus: 0,
    },
  ];

  const totalBonus = myReferrals.reduce((sum, ref) => sum + ref.bonus, 0);
  const activeReferrals = myReferrals.filter((r) => r.status === "active").length;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join The Middleman Network",
          text: `Turn your connections into commissions! Use my referral code: ${referralCode}`,
          url: referralLink,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/app")} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Referral Program</h1>
            <p className="text-sm text-white/80">Invite & Earn Together</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Earnings Summary */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-accent to-green-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5" />
              <p className="text-sm text-white/80">Total Bonus</p>
            </div>
            <p className="text-3xl font-bold">R{totalBonus}</p>
            <p className="text-xs text-white/80 mt-1">From referrals</p>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <p className="text-sm text-white/80">Active Referrals</p>
            </div>
            <p className="text-3xl font-bold">{activeReferrals}</p>
            <p className="text-xs text-white/80 mt-1">Earning together</p>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-primary p-2 rounded-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-bold text-lg">How It Works</h2>
          </div>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Share your code</p>
                <p className="text-sm text-muted-foreground">Invite middlemen to join the network</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-medium">They earn, you earn</p>
                <p className="text-sm text-muted-foreground">Get 5% of their earnings as bonus</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-accent text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Unlimited potential</p>
                <p className="text-sm text-muted-foreground">No limit on referrals or earnings</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Share Your Code */}
        <Card className="p-6">
          <h2 className="font-bold text-lg mb-4">Your Referral Code</h2>
          <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 p-4 rounded-xl mb-4 text-center">
            <p className="text-sm text-muted-foreground mb-2">Your unique code</p>
            <p className="text-3xl font-bold text-primary tracking-wider">{referralCode}</p>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <Input value={referralLink} readOnly className="flex-1" />
              <Button onClick={handleCopy} variant="outline" className="flex-shrink-0">
                {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <Button onClick={handleShare} className="w-full bg-accent hover:bg-accent/90 text-white">
              <Share2 className="w-4 h-4 mr-2" />
              Share Referral Link
            </Button>
          </div>
        </Card>

        {/* My Referrals */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">My Referrals</h2>
            <Badge className="bg-primary text-white">{myReferrals.length} Total</Badge>
          </div>

          <div className="space-y-3">
            {myReferrals.map((referral, idx) => (
              <motion.div key={referral.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}>
                <Card className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary text-white">{referral.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold truncate">{referral.name}</p>
                        <Badge variant={referral.status === "active" ? "default" : "outline"} className={referral.status === "active" ? "bg-accent" : ""}>
                          {referral.status === "active" ? "Active" : "Pending"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>Joined {new Date(referral.joinedDate).toLocaleDateString()}</span>
                        {referral.status === "active" && (
                          <>
                            <span>•</span>
                            <span>{referral.deals} deals</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {referral.status === "active" ? (
                        <>
                          <p className="font-bold text-primary">+R{referral.bonus}</p>
                          <p className="text-xs text-muted-foreground">Your bonus</p>
                        </>
                      ) : (
                        <p className="text-xs text-muted-foreground">Not active yet</p>
                      )}
                    </div>
                  </div>

                  {referral.status === "active" && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Their Earnings: R{referral.earnings}</span>
                        <div className="flex items-center gap-1 text-accent">
                          <TrendingUp className="w-3 h-3" />
                          <span>5% = R{referral.bonus}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bonus Tiers */}
        <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <h2 className="font-bold text-lg">Unlock Higher Bonuses</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div>
                <p className="font-medium">Standard Tier</p>
                <p className="text-sm text-muted-foreground">0-10 referrals</p>
              </div>
              <Badge className="bg-gray-500">5%</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div>
                <p className="font-medium">Silver Tier</p>
                <p className="text-sm text-muted-foreground">11-25 referrals</p>
              </div>
              <Badge className="bg-gray-400">7%</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div>
                <p className="font-medium">Gold Tier</p>
                <p className="text-sm text-muted-foreground">26-50 referrals</p>
              </div>
              <Badge className="bg-yellow-500">10%</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-purple-500">
              <div>
                <p className="font-medium">Platinum Tier</p>
                <p className="text-sm text-muted-foreground">50+ referrals</p>
              </div>
              <Badge className="bg-purple-500">15%</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
