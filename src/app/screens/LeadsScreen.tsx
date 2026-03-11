import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { MessageCircle, UserPlus, Calendar, ArrowLeft } from "lucide-react";
import { mockLeads, mockClients, type Lead } from "../data/mockData";

export function LeadsScreen() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Lead['status'] | 'All'>('All');

  const filteredLeads = filter === 'All' 
    ? mockLeads 
    : mockLeads.filter(lead => lead.status === filter);

  const getClient = (clientId: string) => {
    return mockClients.find(c => c.id === clientId);
  };

  const getStatusColor = (status: Lead['status']) => {
    const colors = {
      New: 'bg-accent/10 text-accent border-accent/20',
      Pending: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      Confirmed: 'bg-green-500/10 text-green-600 border-green-500/20',
      Completed: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
    };
    return colors[status];
  };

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
            <h1 className="text-2xl font-bold">Leads Management</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Filters */}
        <Card className="p-4">
          <Tabs value={filter} onValueChange={(value) => setFilter(value as Lead['status'] | 'All')}>
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="All">All</TabsTrigger>
              <TabsTrigger value="New">New</TabsTrigger>
              <TabsTrigger value="Pending">Pending</TabsTrigger>
              <TabsTrigger value="Confirmed">Confirmed</TabsTrigger>
              <TabsTrigger value="Completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>
        </Card>

        {/* Lead Cards */}
        <div className="space-y-4">
          {filteredLeads.map((lead) => {
            const client = getClient(lead.clientId);
            return (
              <Card key={lead.id} className="p-5 hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">{client?.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{lead.service}</span>
                          • {lead.location}
                        </p>
                        <p className="text-lg font-bold text-primary">R{lead.budget}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button 
                      onClick={() => navigate("/app/providers")}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Assign Provider
                    </Button>
                    {lead.status === 'Confirmed' && (
                      <Button variant="outline" className="flex-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        View Booking
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredLeads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No leads found with this filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
