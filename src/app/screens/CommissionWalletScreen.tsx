import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ArrowLeft, DollarSign, TrendingUp, Clock, CheckCircle, ArrowUpRight, Zap } from "lucide-react";
import { motion } from "motion/react";

interface Transaction {
  id: string;
  type: "commission" | "bonus" | "referral";
  description: string;
  amount: number;
  status: "completed" | "pending" | "processing";
  date: string;
  client?: string;
  provider?: string;
}

export function CommissionWalletScreen() {
  const navigate = useNavigate();
  const [view, setView] = useState<"overview" | "transactions">("overview");

  const walletBalance = {
    available: 3450,
    pending: 1800,
    thisWeek: 950,
    thisMonth: 4200,
  };

  const transactions: Transaction[] = [
    {
      id: "1",
      type: "commission",
      description: "Office Cleaning Match",
      amount: 250,
      status: "completed",
      date: "2026-03-10",
      client: "Tech Startup Inc",
      provider: "CleanPro Services",
    },
    {
      id: "2",
      type: "bonus",
      description: "Urgent Job Bonus",
      amount: 75,
      status: "completed",
      date: "2026-03-09",
    },
    {
      id: "3",
      type: "commission",
      description: "Plumbing Repair Match",
      amount: 500,
      status: "pending",
      date: "2026-03-09",
      client: "John Martinez",
      provider: "Durban Plumbers",
    },
    {
      id: "4",
      type: "referral",
      description: "Referral Bonus - Sarah M.",
      amount: 120,
      status: "completed",
      date: "2026-03-08",
    },
    {
      id: "5",
      type: "commission",
      description: "Electrical Wiring Match",
      amount: 400,
      status: "processing",
      date: "2026-03-08",
      client: "BuildCo Projects",
      provider: "Cape Electricians",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "commission":
        return "bg-primary";
      case "bonus":
        return "bg-orange-500";
      case "referral":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-accent";
      case "pending":
        return "text-orange-500";
      case "processing":
        return "text-blue-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate("/app/middleman")} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Commission Wallet</h1>
            <p className="text-sm text-white/80">Track your earnings</p>
          </div>
        </div>

        <Tabs value={view} onValueChange={(v) => setView(v as any)} className="w-full">
          <TabsList className="w-full bg-white/10">
            <TabsTrigger value="overview" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              Overview
            </TabsTrigger>
            <TabsTrigger value="transactions" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-primary">
              Transactions
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {view === "overview" ? (
          <>
            {/* Balance Card */}
            <Card className="p-6 bg-gradient-to-br from-accent to-green-600 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-white/80 mb-1">Available Balance</p>
                  <p className="text-5xl font-bold">R{walletBalance.available}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                  <DollarSign className="w-10 h-10" />
                </div>
              </div>
              <Button className="w-full bg-white text-accent hover:bg-white/90 font-semibold h-12">
                <ArrowUpRight className="w-5 h-5 mr-2" />
                Withdraw Funds
              </Button>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-4 bg-gradient-to-br from-orange-500 to-red-600 text-white">
                <Clock className="w-5 h-5 mb-2" />
                <p className="text-2xl font-bold">R{walletBalance.pending}</p>
                <p className="text-xs text-white/80">Pending</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-purple-500 to-purple-700 text-white">
                <TrendingUp className="w-5 h-5 mb-2" />
                <p className="text-2xl font-bold">R{walletBalance.thisWeek}</p>
                <p className="text-xs text-white/80">This Week</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-blue-500 to-blue-700 text-white">
                <CheckCircle className="w-5 h-5 mb-2" />
                <p className="text-2xl font-bold">R{walletBalance.thisMonth}</p>
                <p className="text-xs text-white/80">This Month</p>
              </Card>
            </div>

            {/* Commission Breakdown */}
            <Card className="p-6">
              <h3 className="font-bold mb-4">Earning Breakdown</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-lg">
                      <DollarSign className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Standard Commissions</p>
                      <p className="text-sm text-muted-foreground">10% per match</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-primary">R2,850</p>
                </div>

                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-500 p-2 rounded-lg">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Urgent Job Bonuses</p>
                      <p className="text-sm text-muted-foreground">+5% for urgent matches</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-orange-600">R425</p>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-500 p-2 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Referral Bonuses</p>
                      <p className="text-sm text-muted-foreground">5% from referrals</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-purple-600">R175</p>
                </div>
              </div>
            </Card>

            {/* Performance Bonus */}
            <Card className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
              <div className="flex items-start gap-3">
                <div className="bg-yellow-500 p-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold mb-1">Unlock Higher Commission Rates</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Complete 5 more matches this month to unlock 12% commission rate
                  </p>
                  <div className="bg-white h-2 rounded-full overflow-hidden mb-2">
                    <div className="bg-yellow-500 h-full" style={{ width: "70%" }} />
                  </div>
                  <p className="text-xs text-muted-foreground">7 of 12 matches completed</p>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <>
            {/* Transactions List */}
            <div className="space-y-3">
              {transactions.map((transaction, idx) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex gap-3 flex-1">
                        <div className={`${getTypeColor(transaction.type)} p-2 rounded-lg flex-shrink-0`}>
                          <DollarSign className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                          {transaction.client && transaction.provider && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {transaction.client} → {transaction.provider}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className={`text-lg font-bold ${transaction.status === "completed" ? "text-accent" : "text-muted-foreground"}`}>
                          +R{transaction.amount}
                        </p>
                        <Badge
                          variant="outline"
                          className={`${getStatusColor(transaction.status)} text-xs capitalize`}
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getTypeColor(transaction.type)} text-white text-xs`}>
                        {transaction.type}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}