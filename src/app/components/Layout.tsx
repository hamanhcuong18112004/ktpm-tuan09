import { Outlet, useNavigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isAuthPage = location.pathname === "/" || location.pathname === "/register";

  return (
    <div className="min-h-screen bg-background dark">
      {user && !isAuthPage && (
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1
                className="cursor-pointer hover:opacity-80 transition-opacity text-white"
                onClick={() => navigate("/tours")}
              >
                Travel Booking
              </h1>
              {/* <nav className="flex gap-4">
                <Button
                  variant={location.pathname === "/tours" ? "default" : "ghost"}
                  onClick={() => navigate("/tours")}
                >
                  Tours
                </Button>
              </nav> */}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">{user.username}</span>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </header>
      )}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
