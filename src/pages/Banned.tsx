import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home } from "lucide-react";

const Banned = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-destructive/10">
              <AlertTriangle className="w-12 h-12 text-destructive" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Access Restricted
          </h1>
          <p className="text-muted-foreground">
            Your request has been flagged as potentially malicious. Please contact support if you believe this is an error.
          </p>
        </div>

        <Button
          onClick={() => navigate("/")}
          className="w-full"
          size="lg"
        >
          <Home className="mr-2 h-5 w-5" />
          Return Home
        </Button>
      </div>
    </div>
  );
};

export default Banned;
