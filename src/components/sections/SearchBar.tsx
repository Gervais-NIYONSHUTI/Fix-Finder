import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { Button } from "../ui/Button";

interface SearchBarProps {
  variant?: "hero" | "compact";
  initialQuery?: string;
  initialLocation?: string;
  className?: string;
}

export function SearchBar({
  variant = "hero",
  initialQuery = "",
  initialLocation = "",
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("sector", location);
    navigate(`/search?${params.toString()}`);
  };

  const isCompact = variant === "compact";

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row items-stretch gap-2 sm:gap-0 bg-white rounded-2xl
        shadow-lifted border border-border p-2
        ${isCompact ? "max-w-2xl" : "max-w-2xl mx-auto"} w-full ${className}`}
    >
      <div className="flex items-center gap-3 flex-1 px-4 py-2.5 sm:border-r border-border">
        <Search size={19} className="text-ink-faint shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What do you need? e.g. electrician"
          className="w-full outline-none text-[15px] text-ink placeholder:text-ink-faint bg-transparent"
        />
      </div>
      <div className="flex items-center gap-3 flex-1 px-4 py-2.5">
        <MapPin size={19} className="text-ink-faint shrink-0" />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Sector, e.g. Kimihurura"
          className="w-full outline-none text-[15px] text-ink placeholder:text-ink-faint bg-transparent"
        />
      </div>
      <Button type="submit" variant="primary" size={isCompact ? "md" : "lg"} className="shrink-0">
        Search
      </Button>
    </form>
  );
}
