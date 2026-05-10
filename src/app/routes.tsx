import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";
import ToursPage from "./components/pages/ToursPage";
import TourDetailPage from "./components/pages/TourDetailPage";
import BookingPage from "./components/pages/BookingPage";
import PaymentPage from "./components/pages/PaymentPage";
import ConfirmationPage from "./components/pages/ConfirmationPage";
import NotFoundPage from "./components/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LoginPage },
      { path: "register", Component: RegisterPage },
      { path: "tours", Component: ToursPage },
      { path: "tours/:id", Component: TourDetailPage },
      { path: "booking/:tourId", Component: BookingPage },
      { path: "payment/:bookingId", Component: PaymentPage },
      { path: "confirmation/:bookingId", Component: ConfirmationPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
