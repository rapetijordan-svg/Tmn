import { useNavigate, useParams } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ArrowLeft, Star, MapPin, DollarSign, Clock, MessageCircle, Calendar, User } from "lucide-react";
import { mockProviders } from "../data/mockData";

export function ProviderProfileScreen() {
  const navigate = useNavigate();
  const { providerId } = useParams();
  const provider = mockProviders.find(p => p.id === providerId);

  if (!provider) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Provider not found</p>
      </div>
    );
  }

  const availabilitySlots = [
    { day: 'Mon', slots: ['09:00', '11:00', '14:00', '16:00'] },
    { day: 'Tue', slots: ['09:00', '11:00', '14:00', '16:00'] },
    { day: 'Wed', slots: ['09:00', '11:00', '14:00', '16:00'] },
    { day: 'Thu', slots: ['09:00', '11:00', '14:00', '16:00'] },
    { day: 'Fri', slots: ['09:00', '11:00', '14:00', '16:00'] },
  ];

  const reviews = [
    { name: 'Thabo M', rating: 5, comment: 'Excellent service! Very professional and on time.', date: '2026-03-05' },
    { name: 'Sarah K', rating: 5, comment: 'Highly recommend! Great quality work.', date: '2026-03-01' },
    { name: 'John D', rating: 4, comment: 'Good service, would use again.', date: '2026-02-28' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/app/providers")}
              className="p-2 hover:bg-secondary rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Provider Profile</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Provider Header */}
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <Avatar className="w-20 h-20 bg-primary">
              <AvatarFallback className="bg-primary text-white text-2xl">
                <User className="w-10 h-10" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{provider.name}</h2>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 bg-accent/10 px-3 py-1 rounded-full">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-bold">{provider.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({provider.reviews} reviews)
                </span>
              </div>
              <p className="text-muted-foreground mb-4">{provider.bio}</p>
              
              <div className="flex flex-wrap gap-2">
                {provider.services.map((service) => (
                  <Badge key={service} variant="secondary">
                    {service}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 p-4 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-medium">{provider.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Pricing</p>
                <p className="font-medium">R{provider.pricing}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Hours</p>
                <p className="font-medium">{provider.availability}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Availability Calendar */}
        <Card className="p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Availability Calendar
          </h3>
          <div className="grid grid-cols-5 gap-4">
            {availabilitySlots.map((daySlots) => (
              <div key={daySlots.day} className="space-y-2">
                <p className="font-medium text-center text-sm">{daySlots.day}</p>
                {daySlots.slots.map((slot) => (
                  <button
                    key={slot}
                    className="w-full py-2 px-3 text-xs rounded-lg bg-accent/10 hover:bg-accent hover:text-white transition-colors"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </Card>

        {/* Reviews */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Ratings & Reviews</h3>
          <div className="space-y-4">
            {reviews.map((review, idx) => (
              <div key={idx} className="border-b border-border pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{review.name}</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{review.comment}</p>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 sticky bottom-24 pb-4">
          <Button variant="outline" className="flex-1">
            <MessageCircle className="w-4 h-4 mr-2" />
            Message Provider
          </Button>
          <Button
            onClick={() => navigate(`/app/booking/001/${provider.id}`)}
            className="flex-1 bg-accent hover:bg-accent/90"
          >
            Send Booking
          </Button>
        </div>
      </div>
    </div>
  );
}
