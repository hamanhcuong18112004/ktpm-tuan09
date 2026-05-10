import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "../../services/api";
import { Tour } from "../../types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    setIsLoading(true);
    try {
      const data = await api.getTours();
      setTours(data);
    } catch (error) {
      console.error("Failed to load tours:", error);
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading tours...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1>Available Tours</h1>
        <p className="text-muted-foreground mt-2">
          Explore our selection of amazing tour packages
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map((tour) => (
          <Card key={tour.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{tour.name}</CardTitle>
              <CardDescription>{tour.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{tour.description}</p>
                {tour.duration && (
                  <p className="text-sm">
                    <span className="text-muted-foreground">Duration:</span> {tour.duration}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="text-primary">{formatPrice(tour.price)}</p>
                </div>
                <Button onClick={() => navigate(`/tours/${tour.id}`)}>
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
