import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowLeft, CheckCircle, Calendar, Clock, MapPin, User, Briefcase, DollarSign } from "lucide-react";
import { mockLeads, mockProviders, mockClients } from "../data/mockData";

export function BookingConfirmationScreen() {
  const navigate = useNavigate();
  const { leadId, providerId } = useParams();
  const [isConfirming, setIsConfirming] = useState(false);

  const lead = mockLeads.find(l => l.id === leadId);
  const provider = mockProviders.find(p => p.id === providerId);
  const client = lead ? mockClients.find(c => c.id === lead.clientId) : null;

  if (!lead || !provider || !client) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Booking information not found</p>
      </div>
    );
  }

  const commissionRate = 0.1; // 10%
  const commission = lead.budget * commissionRate;
  const bookingDate = new Date('2026-03-12T14:00:00');

  const handleConfirmBooking = () => {
    setIsConfirming(true);
    setTimeout(() => {
      navigate('/app/earnings');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-secondary rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Booking Confirmation</h1>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {isConfirming && (
          <Card className="p-6 bg-accent/10 border-accent/20">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-accent animate-pulse" />
              <p className="font-medium text-accent">Confirming booking...</p>
            </div>
          </Card>
        )}

        {/* Booking Summary */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-6">Booking Summary</h2>
          
          <div className="space-y-4">
            {/* Client */}
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="font-medium">{client.name}</p>
              </div>
            </div>

            {/* Provider */}
            <div className="flex items-start gap-3">
              <div className="bg-accent/10 p-2 rounded-lg">
                <Briefcase className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Provider</p>
                <p className="font-medium">{provider.name}</p>
                <p className="text-sm text-muted-foreground">★ {provider.rating} • {provider.reviews} reviews</p>
              </div>
            </div>

            {/* Service */}
            <div className="flex items-start gap-3">
              <div className="bg-purple-500/10 p-2 rounded-lg">
                <Briefcase className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Service</p>
                <p className="font-medium">{lead.service}</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-3">
              <div className="bg-blue-500/10 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{lead.location}</p>
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex items-start gap-3">
              <div className="bg-orange-500/10 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Date & Time</p>
                <p className="font-medium">{bookingDate.toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">{bookingDate.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Pricing Details
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Service Price</p>
              <p className="font-medium">R{lead.budget}</p>
            </div>
            <div className="flex items-center justify-between text-accent">
              <p className="font-medium">Your Commission (10%)</p>
              <p className="text-2xl font-bold">R{commission}</p>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 sticky bottom-24">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex-1"
            disabled={isConfirming}
          >
            Edit Details
          </Button>
          <Button
            onClick={handleConfirmBooking}
            className="flex-1 bg-accent hover:bg-accent/90"
            disabled={isConfirming}
          >
            {isConfirming ? 'Confirming...' : 'Confirm Booking'}
          </Button>
        </div>
      </div>
    </div>
  );
}
