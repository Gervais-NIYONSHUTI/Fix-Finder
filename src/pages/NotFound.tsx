import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5 text-center">
      <div>
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
          <Compass size={28} />
        </span>
        <h1 className="font-display font-bold text-3xl text-ink">Page not found</h1>
        <p className="text-ink-soft mt-2 max-w-sm mx-auto">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link to="/" className="inline-block mt-6">
          <Button variant="primary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
