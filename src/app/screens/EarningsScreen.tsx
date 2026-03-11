import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ArrowLeft, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mockEarningsData, mockWeeklyEarnings, mockMonthlyEarnings } from "../data/mockData";

type Period = 'daily' | 'weekly' | 'monthly';

export function EarningsScreen() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<Period>('daily');

  const getChartData = () => {
    switch (period) {
      case 'weekly':
        return mockWeeklyEarnings;
      case 'monthly':
        return mockMonthlyEarnings;
      default:
        return mockEarningsData;
    }
  };

  const getTotalEarnings = () => {
    const data = getChartData();
    return data.reduce((sum, item) => sum + item.amount, 0);
  };

  const chartData = getChartData();
  const totalEarnings = getTotalEarnings();
  const avgEarnings = Math.round(totalEarnings / chartData.length);

  const stats = [
    { label: 'Total Earnings', value: `R${totalEarnings}`, icon: DollarSign, color: 'from-primary to-blue-600' },
    { label: 'Average', value: `R${avgEarnings}`, icon: TrendingUp, color: 'from-accent to-green-600' },
    { label: 'Bookings', value: '12', icon: Calendar, color: 'from-purple-500 to-pink-600' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/app")}
              className="p-2 hover:bg-secondary rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Earnings Dashboard</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className={`p-6 bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/80 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Period Selector */}
        <Card className="p-4">
          <Tabs value={period} onValueChange={(value) => setPeriod(value as Period)}>
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </Tabs>
        </Card>

        {/* Earnings Chart */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h3 className="font-bold">Income Growth</h3>
          </div>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart key={`chart-${period}`} data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid key={`grid-${period}`} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  key={`xaxis-${period}`}
                  dataKey="date" 
                  stroke="#6B7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  key={`yaxis-${period}`}
                  stroke="#6B7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  key={`tooltip-${period}`}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                  formatter={(value: number) => [`R${value}`, 'Earnings']}
                />
                <Line
                  key={`line-${period}`}
                  type="monotone"
                  dataKey="amount"
                  stroke="#22C55E"
                  strokeWidth={3}
                  dot={{ fill: '#22C55E', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {[
              { client: 'Sarah M', service: 'Cleaning', amount: 25, date: '2026-03-10' },
              { client: 'John K', service: 'Plumbing', amount: 50, date: '2026-03-09' },
              { client: 'Lisa R', service: 'Electrical', amount: 40, date: '2026-03-08' },
              { client: 'Michael T', service: 'Gardening', amount: 30, date: '2026-03-07' },
            ].map((transaction, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <div>
                  <p className="font-medium">{transaction.client}</p>
                  <p className="text-sm text-muted-foreground">{transaction.service}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-accent">+R{transaction.amount}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}