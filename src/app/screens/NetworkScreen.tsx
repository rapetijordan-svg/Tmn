import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ArrowLeft, Plus, MessageCircle, Share2, User, MapPin, DollarSign, Briefcase } from "lucide-react";
import { mockNetworkPosts, type NetworkPost } from "../data/mockData";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function NetworkScreen() {
  const navigate = useNavigate();
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  const getPostTypeColor = (type: NetworkPost['type']) => {
    const colors = {
      'Lead Share': 'bg-accent/10 text-accent border-accent/20',
      'Provider Request': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'Partnership': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    };
    return colors[type];
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const handlePostSubmit = () => {
    setNewPostContent("");
    setShowNewPost(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/app")}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold">Networking Feed</h1>
            </div>
            <Button
              onClick={() => setShowNewPost(!showNewPost)}
              className="bg-accent hover:bg-accent/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* New Post Form */}
        {showNewPost && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-6">
              <h3 className="font-bold mb-4">Create New Post</h3>
              <Textarea
                placeholder="Share a lead, request a provider, or propose a partnership..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="mb-4 min-h-32"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowNewPost(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handlePostSubmit}
                  className="bg-accent hover:bg-accent/90"
                  disabled={!newPostContent.trim()}
                >
                  Post
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Network Posts */}
        {mockNetworkPosts.map((post) => (
          <Card key={post.id} className="p-5 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              {/* Post Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Avatar className="w-10 h-10 bg-primary">
                    <AvatarFallback className="bg-primary text-white">
                      <User className="w-5 h-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{post.userName}</p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getPostTypeColor(post.type)}`}>
                        {post.type}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {getTimeAgo(post.timestamp)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-sm">{post.content}</p>

              {/* Post Details */}
              {post.service && (
                <div className="flex flex-wrap gap-3 text-sm">
                  {post.service && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Briefcase className="w-4 h-4" />
                      <span>{post.service}</span>
                    </div>
                  )}
                  {post.location && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{post.location}</span>
                    </div>
                  )}
                  {post.budget && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span>R{post.budget}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center gap-4 pt-2 border-t border-border">
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.replies} {post.replies === 1 ? 'Reply' : 'Replies'}</span>
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}