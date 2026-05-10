import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router";
import { BookTourResponse, BookingStatus } from "../../types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

export default function ConfirmationPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState<BookTourResponse | null>(null);

  useEffect(() => {
    const data = location.state?.bookingData as BookTourResponse;
    if (data) {
      setBookingData(data);
    } else {
      navigate("/tours");
    }
  }, [location, navigate]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const isSuccess = bookingData?.booking.status === BookingStatus.SUCCESS;

  if (!bookingData) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading confirmation...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className={isSuccess ? "border-primary" : "border-destructive"}>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center"
               style={{ backgroundColor: isSuccess ? "#2d5f3f" : "#dc2626" }}>
            {isSuccess ? (
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <CardTitle className="text-3xl">
            {isSuccess ? "Booking Confirmed!" : "Booking Failed"}
          </CardTitle>
          <CardDescription>
            {isSuccess
              ? "Your tour has been successfully booked. We've sent a confirmation email to you."
              : "Unfortunately, your booking could not be processed. Please try again or contact support."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Separator />

          <div className="space-y-4">
            <h3>Booking Details</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
                <p className="font-mono">#{bookingData.booking.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <p className={isSuccess ? "text-primary" : "text-destructive"}>
                  {bookingData.booking.status}
                </p>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-sm text-muted-foreground mb-1">Tour Name</p>
              <p>{bookingData.tour.name}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p>{bookingData.tour.location}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Duration</p>
                <p>{bookingData.tour.duration}</p>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Paid</p>
              <p className="text-2xl text-primary">{formatPrice(bookingData.tour.price)}</p>
            </div>

            {isSuccess && bookingData.booking.createdAt && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Booked On</p>
                <p>{new Date(bookingData.booking.createdAt).toLocaleString("vi-VN")}</p>
              </div>
            )}
          </div>

          <Separator />

          <div className="flex gap-4">
            <Button className="flex-1" onClick={() => navigate("/tours")}>
              Browse More Tours
            </Button>
            {!isSuccess && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate(`/booking/${bookingData.tour.id}`)}
              >
                Try Again
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
