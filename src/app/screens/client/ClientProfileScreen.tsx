import { useNavigate } from "react-router";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { User, MapPin, Mail, Phone, Settings, LogOut, CreditCard, Bell } from "lucide-react";

export function ClientProfileScreen() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: "Edit Profile", path: "/app/client/edit-profile" },
    { icon: CreditCard, label: "Payment Methods", path: "/app/client/payment" },
    { icon: Bell, label: "Notifications", path: "/app/client/notifications" },
    { icon: Settings, label: "Settings", path: "/app/client/settings" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <Avatar className="w-24 h-24 bg-white mb-4">
              <AvatarFallback className="bg-white text-primary text-3xl font-bold">JD</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold mb-1">John Doe</h1>
            <p className="text-white/80">Client Account</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-4 -mt-6">
        {/* Info Card */}
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">john.doe@email.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">+27 123 456 789</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">Johannesburg, South Africa</span>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">12</p>
            <p className="text-xs text-muted-foreground">Jobs Posted</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-accent">8</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-purple-500">4.8</p>
            <p className="text-xs text-muted-foreground">Rating</p>
          </Card>
        </div>

        {/* Menu Items */}
        <Card className="divide-y divide-border">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
              >
                <Icon className="w-5 h-5 text-muted-foreground" />
                <span className="flex-1 text-left font-medium">{item.label}</span>
                <span className="text-muted-foreground">›</span>
              </button>
            );
          })}
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => navigate("/role-selection")}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
