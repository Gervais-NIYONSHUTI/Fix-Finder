import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import workersData from "../data/workers.json";
import categoriesData from "../data/categories.json";
import type { Worker, Category } from "../types";
import { SearchBar } from "../components/sections/SearchBar";
import { FilterChips } from "../components/sections/FilterChips";
import { WorkerCard } from "../components/cards/WorkerCard";
import { Select } from "../components/ui/Input";
import { Reveal } from "../components/ui/Reveal";

const workers = workersData as Worker[];
const categories = categoriesData as Category[];
const professionNames = categories.map((c) => c.name);

type SortOption = "rating" | "price-low" | "price-high" | "experience";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() ?? "";
  const sectorParam = searchParams.get("sector")?.toLowerCase() ?? "";
  const categoryParam = searchParams.get("category");

  const [profession, setProfession] = useState<string | null>(categoryParam ?? null);
  const [sort, setSort] = useState<SortOption>("rating");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const results = useMemo(() => {
    let filtered = workers.filter((w) => {
      const matchesQuery =
        !query ||
        w.profession.toLowerCase().includes(query) ||
        w.name.toLowerCase().includes(query) ||
        w.skills.some((s) => s.toLowerCase().includes(query));
      const matchesSector = !sectorParam || w.sector.toLowerCase().includes(sectorParam);
      const matchesProfession = !profession || w.profession === profession;
      const matchesVerified = !verifiedOnly || w.verified;
      return matchesQuery && matchesSector && matchesProfession && matchesVerified;
    });

    filtered = [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-low":
          return a.startingPrice - b.startingPrice;
        case "price-high":
          return b.startingPrice - a.startingPrice;
        case "experience":
          return b.yearsExperience - a.yearsExperience;
        default:
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
      }
    });

    return filtered;
  }, [query, sectorParam, profession, sort, verifiedOnly]);

  const hasActiveFilters = profession || verifiedOnly;

  return (
    <div className="bg-bg min-h-screen">
      <div className="sticky top-[72px] z-40 bg-white/90 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4">
          <SearchBar
            variant="compact"
            initialQuery={searchParams.get("q") ?? ""}
            initialLocation={searchParams.get("sector") ?? ""}
          />
          <div className="mt-4 flex items-center justify-between gap-4">
            <FilterChips options={professionNames} selected={profession} onSelect={setProfession} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl text-ink">
              {results.length} professional{results.length !== 1 ? "s" : ""} found
            </h1>
            {(query || sectorParam) && (
              <p className="text-sm text-ink-faint mt-1">
                {query && <>for "{query}"</>} {query && sectorParam && <> · </>}
                {sectorParam && <>near {searchParams.get("sector")}</>}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setVerifiedOnly((v) => !v)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors
                ${verifiedOnly
                  ? "bg-secondary/10 border-secondary/30 text-secondary-dark"
                  : "bg-white border-border text-ink-soft hover:border-ink-faint"}`}
            >
              <SlidersHorizontal size={15} />
              Verified only
            </button>
            <Select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="w-44"
              aria-label="Sort by"
            >
              <option value="rating">Top rated</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="experience">Most experienced</option>
            </Select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            {profession && (
              <button
                onClick={() => setProfession(null)}
                className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {profession} <X size={14} />
              </button>
            )}
            {verifiedOnly && (
              <button
                onClick={() => setVerifiedOnly(false)}
                className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-secondary/10 text-secondary-dark text-sm font-medium"
              >
                Verified only <X size={14} />
              </button>
            )}
          </div>
        )}

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((worker, i) => (
              <Reveal key={worker.id} delay={Math.min(i * 40, 240)}>
                <WorkerCard worker={worker} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-24">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-ink-faint mb-5">
              <SearchX size={28} />
            </span>
            <h3 className="font-display font-semibold text-xl text-ink">No matches for this search</h3>
            <p className="text-ink-soft mt-2 max-w-sm">
              Try a different trade, clear the verified filter, or search a nearby sector.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
