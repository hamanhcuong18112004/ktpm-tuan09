import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { api } from "../../services/api";
import { Tour } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

export default function TourDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<Tour | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (id) {
      loadTour(parseInt(id));
    }
  }, [id]);

  const loadTour = async (tourId: number) => {
    setIsLoading(true);
    try {
      const data = await api.getTourById(tourId);
      setTour(data);
    } catch (error) {
      console.error("Failed to load tour:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleBookNow = () => {
    if (!user) {
      navigate("/");
      return;
    }
    navigate(`/booking/${tour?.id}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading tour details...</p>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-muted-foreground">Tour not found</p>
        <Button onClick={() => navigate("/tours")}>Back to Tours</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate("/tours")}>
        ← Back to Tours
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{tour.name}</CardTitle>
          <CardDescription className="text-base">{tour.location}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-2">Description</h3>
            <p className="text-muted-foreground">{tour.description}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Duration</p>
              <p>{tour.duration || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p>{tour.location || "N/A"}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between pt-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Price</p>
              <p className="text-2xl text-primary">{formatPrice(tour.price)}</p>
            </div>
            <Button size="lg" onClick={handleBookNow}>
              Book Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
