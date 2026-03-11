import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Bell, Sparkles, Send, User, TrendingUp, Trophy, Gift, Zap, Target } from "lucide-react";
import { mockLeads } from "../data/mockData";
import { motion } from "motion/react";

export function DashboardScreen() {
  const navigate = useNavigate();
  const [aiInput, setAiInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content: `Good morning! You have ${mockLeads.filter(l => l.status === 'New').length} new leads today. Ready to start matching?`,
      typing: false,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!aiInput.trim()) return;

    const userMessage = { role: "user", content: aiInput, typing: false };
    setMessages([...messages, userMessage]);
    setIsTyping(true);

    // Simulate AI typing and response
    setTimeout(() => {
      const responses = [
        "I'm analyzing the best providers for your high-value leads...",
        "Based on your network, I recommend connecting with CleanPro Services. They have a 4.7 rating and match your budget.",
        "You could earn R1,200 this week by assigning 3 high-value leads. Want me to suggest the best matches?",
        "I found 5 providers in Sandton who specialize in that service. Shall I show you the top 3?",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const aiResponse = {
        role: "ai",
        content: randomResponse,
        typing: true,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);

    setAiInput("");
  };

  const quickActions = [
    { label: "Match Providers", path: "/app/providers", color: "bg-primary", icon: Target },
    { label: "View Leads", path: "/app/leads", color: "bg-accent", icon: Zap },
    { label: "Global Map", path: "/app/global-map", color: "bg-purple-500", icon: Trophy },
    { label: "Network Insights", path: "/app/network-insights", color: "bg-orange-500", icon: Gift },
  ];

  const newLeads = mockLeads.filter(l => l.status === 'New');
  const todayEarnings = 400; // Mock data

  // AI Predictive Insights
  const aiInsights = [
    {
      title: "High-Value Lead Alert",
      description: "John K's plumbing job in Durban (R500) - Perfect match with Durban Plumbers!",
      action: "Assign Now",
      color: "from-accent to-green-600",
      badge: "High Commission",
      path: "/app/leads",
    },
    {
      title: "Weekly Goal Progress",
      description: "You're 60% to your R2,000 weekly goal. Assign 2 more leads to reach it!",
      action: "View Leads",
      color: "from-purple-500 to-purple-700",
      badge: "Goal Tracker",
      path: "/app/leads",
    },
    {
      title: "Top Provider Available",
      description: "CleanPro Services (4.7★) has openings today. Match with Sarah M's cleaning request!",
      action: "Match Now",
      color: "from-orange-500 to-orange-700",
      badge: "Opportunity",
      path: "/app/providers",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 bg-primary">
                <AvatarFallback className="bg-primary text-white">
                  <User className="w-6 h-6" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-bold">Tyreece M</h2>
                <p className="text-sm text-muted-foreground">Middleman</p>
              </div>
            </div>
            <button className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Daily Earnings Card */}
        <Card className="bg-gradient-to-br from-primary to-blue-600 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 mb-1">Today's Earnings</p>
              <h1 className="text-4xl font-bold">R{todayEarnings}</h1>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>
        </Card>

        {/* AI Chat */}
        <Card className="p-6 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-accent to-green-500 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold">AI Assistant</h3>
          </div>

          <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
            {messages.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.role === "ai"
                      ? "bg-gradient-to-r from-accent/10 to-green-500/10 border border-accent/20"
                      : "bg-primary text-white"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gradient-to-r from-accent/10 to-green-500/10 border border-accent/20 p-4 rounded-2xl">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                      className="w-2 h-2 bg-accent rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                      className="w-2 h-2 bg-accent rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                      className="w-2 h-2 bg-accent rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Ask AI anything..."
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} className="bg-accent hover:bg-accent/90">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                onClick={() => navigate(action.path)}
                className={`${action.color} hover:opacity-90 h-auto py-4 text-white shadow-md flex flex-col gap-2`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-sm">{action.label}</span>
              </Button>
            );
          })}
        </div>

        {/* New Leads Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">New Leads</h3>
            <button
              onClick={() => navigate("/app/leads")}
              className="text-sm text-primary hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {newLeads.slice(0, 3).map((lead) => (
              <Card
                key={lead.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate("/app/leads")}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{lead.service}</p>
                    <p className="text-sm text-muted-foreground">
                      {lead.location} • R{lead.budget}
                    </p>
                  </div>
                  <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                    New
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Predictive Insights */}
        <div>
          <h3 className="font-bold mb-4">AI Recommendations</h3>
          <div className="space-y-3">
            {aiInsights.map((insight, idx) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  className={`p-4 bg-gradient-to-r ${insight.color} text-white hover:shadow-lg transition-all cursor-pointer`}
                  onClick={() => navigate(insight.path)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4" />
                        <p className="font-bold">{insight.title}</p>
                      </div>
                      <p className="text-sm text-white/90">{insight.description}</p>
                    </div>
                    <Badge className="bg-white/20 text-white border-white/30 text-xs">
                      {insight.badge}
                    </Badge>
                  </div>
                  <Button
                    size="sm"
                    className="bg-white text-primary hover:bg-white/90 w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(insight.path);
                    }}
                  >
                    {insight.action}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}