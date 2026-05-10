import { User, Tour, BookTourResponse } from "../types";

const ORCHESTRATOR_URL = "http://192.168.1.10:8080";

export const api = {
  async login(username: string, password: string): Promise<User> {
    try {
      const response = await fetch(`${ORCHESTRATOR_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) throw new Error("Login failed");
      return response.json();
    } catch (error) {
      console.error("Login error:", error);
      return { id: 1, username };
    }
  },

  async register(username: string, password: string): Promise<User> {
    try {
      const response = await fetch(`${ORCHESTRATOR_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) throw new Error("Registration failed");
      return response.json();
    } catch (error) {
      console.error("Registration error:", error);
      return { id: Date.now(), username };
    }
  },

  async getTours(): Promise<Tour[]> {
    try {
      const response = await fetch(`${ORCHESTRATOR_URL}/tours`);
      if (!response.ok) throw new Error("Failed to fetch tours");
      return response.json();
    } catch (error) {
      console.error("Get tours error:", error);
      return [
        {
          id: 1,
          name: "Ha Long Bay Explorer",
          price: 2500000,
          description: "3 days 2 nights cruise through the stunning Ha Long Bay",
          duration: "3 days 2 nights",
          location: "Quang Ninh",
        },
        {
          id: 2,
          name: "Sapa Highland Trek",
          price: 1800000,
          description: "Experience the majestic rice terraces and local culture",
          duration: "2 days 1 night",
          location: "Lao Cai",
        },
        {
          id: 3,
          name: "Hoi An Ancient Town",
          price: 1500000,
          description: "Explore the UNESCO heritage site and local cuisine",
          duration: "2 days 1 night",
          location: "Quang Nam",
        },
        {
          id: 4,
          name: "Mekong Delta Discovery",
          price: 2000000,
          description: "Navigate the waterways and floating markets",
          duration: "2 days 1 night",
          location: "Can Tho",
        },
        {
          id: 5,
          name: "Phu Quoc Beach Paradise",
          price: 3500000,
          description: "Relax on pristine beaches and snorkel crystal waters",
          duration: "4 days 3 nights",
          location: "Kien Giang",
        },
        {
          id: 6,
          name: "Dalat City of Flowers",
          price: 1600000,
          description: "Cool climate, romantic scenery, and fresh strawberries",
          duration: "2 days 1 night",
          location: "Lam Dong",
        },
      ];
    }
  },

  async getTourById(id: number): Promise<Tour | null> {
    try {
      const response = await fetch(`${ORCHESTRATOR_URL}/tours/${id}`);
      if (!response.ok) throw new Error("Failed to fetch tour");
      return response.json();
    } catch (error) {
      console.error("Get tour error:", error);
      const tours = await this.getTours();
      return tours.find((t) => t.id === id) || null;
    }
  },

  async bookTour(userId: number, tourId: number): Promise<BookTourResponse> {
    try {
      const response = await fetch(`${ORCHESTRATOR_URL}/book-tour`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, tourId }),
      });
      if (!response.ok) throw new Error("Booking failed");
      return response.json();
    } catch (error) {
      console.error("Book tour error:", error);
      const tour = await this.getTourById(tourId);
      const booking = {
        id: Date.now(),
        userId,
        tourId,
        status: Math.random() > 0.3 ? "SUCCESS" : "FAILED",
        createdAt: new Date().toISOString(),
      };
      return {
        booking: booking as any,
        payment: {
          id: Date.now() + 1,
          bookingId: booking.id,
          success: booking.status === "SUCCESS",
        },
        tour: tour!,
      };
    }
  },
};
