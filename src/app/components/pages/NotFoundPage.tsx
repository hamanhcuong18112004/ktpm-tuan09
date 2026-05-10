import { useNavigate } from "react-router";
import { Button } from "../ui/button";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="text-center space-y-2">
        <h1 className="text-6xl">404</h1>
        <h2>Page Not Found</h2>
        <p className="text-muted-foreground">
          The page you are looking for does not exist.
        </p>
      </div>
      <Button onClick={() => navigate("/tours")}>
        Go to Tours
      </Button>
    </div>
  );
}
