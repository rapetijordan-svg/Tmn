import { Card } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { MessageSquare } from "lucide-react";

export function ClientMessagesScreen() {
  const conversations = [
    {
      id: "1",
      name: "CleanPro Services",
      lastMessage: "I'll be there at 2 PM tomorrow",
      time: "10 min ago",
      unread: 2,
      avatar: "CP",
    },
    {
      id: "2",
      name: "Marcus Chen",
      lastMessage: "The quote is ready for your review",
      time: "1 hour ago",
      unread: 0,
      avatar: "MC",
    },
    {
      id: "3",
      name: "Sarah (Middleman)",
      lastMessage: "I found the perfect provider for you",
      time: "2 hours ago",
      unread: 1,
      avatar: "SM",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <h1 className="text-2xl font-bold">Messages</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-3">
        {conversations.map((conv) => (
          <Card key={conv.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 bg-primary">
                <AvatarFallback className="bg-primary text-white">{conv.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold truncate">{conv.name}</h3>
                  <span className="text-xs text-muted-foreground">{conv.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <Badge className="bg-primary text-white">{conv.unread}</Badge>
              )}
            </div>
          </Card>
        ))}

        {conversations.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No messages yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
