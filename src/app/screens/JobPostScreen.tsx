import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Sparkles, MapPin, DollarSign, Calendar, Loader } from "lucide-react";
import { motion } from "motion/react";

export function JobPostScreen() {
  const navigate = useNavigate();
  const [useAI, setUseAI] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleAIGenerate = () => {
    setGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setDescription(
        `Looking for a professional ${jobTitle.toLowerCase()} service with the following requirements:\n\n` +
        `Scope of Work:\n` +
        `• Complete ${jobTitle.toLowerCase()} service\n` +
        `• Quality materials and professional tools required\n` +
        `• Clean-up after completion\n\n` +
        `Required Skills:\n` +
        `• Proven experience in ${jobTitle.toLowerCase()}\n` +
        `• Professional certifications preferred\n` +
        `• Good communication skills\n\n` +
        `Timeline: To be completed within agreed timeframe\n` +
        `Budget: Competitive rates, open to negotiation`
      );
      setBudget("500-1000");
      setGenerating(false);
    }, 2000);
  };

  const handlePost = () => {
    // Navigate to matches
    navigate("/app/client");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/app/client")} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Post a New Job</h1>
              <p className="text-sm text-muted-foreground">Find the perfect service provider</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* AI Assistant Card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <div className="flex items-start gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold mb-1">AI Job Generator</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Just enter a brief title, and our AI will create a complete job description with pricing estimates and required skills
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={useAI ? "default" : "outline"}
                    onClick={() => setUseAI(!useAI)}
                    className={useAI ? "bg-primary" : ""}
                  >
                    {useAI ? "AI Enabled" : "Enable AI Assistant"}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Job Details Form */}
        <Card className="p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Job Title *</label>
              <Input
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Office Deep Cleaning"
                className="h-12"
              />
              {useAI && jobTitle && (
                <Button
                  size="sm"
                  onClick={handleAIGenerate}
                  disabled={generating}
                  className="mt-2 bg-primary hover:bg-primary/90"
                >
                  {generating ? (
                    <>
                      <Loader className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Full Description
                    </>
                  )}
                </Button>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you need..."
                rows={8}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {description.length} characters
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Location *
                </label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Sandton"
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <DollarSign className="w-4 h-4 inline mr-1" />
                  Budget (R)
                </label>
                <Input
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g., 500-1000"
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Deadline
              </label>
              <Input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="h-12"
              />
            </div>
          </div>
        </Card>

        {/* AI Insights */}
        {description && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-4 bg-gradient-to-r from-accent/10 to-green-500/10 border-accent/20">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold mb-2">AI Insights</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-accent text-white">Estimated Match</Badge>
                      <span className="text-muted-foreground">12 providers available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-blue-500 text-white">Avg. Price</Badge>
                      <span className="text-muted-foreground">R650 - R850 for similar jobs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-purple-500 text-white">Timeline</Badge>
                      <span className="text-muted-foreground">Usually completed in 2-3 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Post Button */}
        <Button
          onClick={handlePost}
          disabled={!jobTitle || !description || !location}
          className="w-full h-14 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white text-lg font-semibold shadow-lg"
        >
          Post Job & Find Providers
        </Button>
      </div>
    </div>
  );
}