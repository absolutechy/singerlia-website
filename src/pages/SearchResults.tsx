import React, { useEffect, useMemo, useState } from "react";
import { Filter } from "lucide-react";
import singerService from "@/api/services/singerService";
import genreService, { type Genre } from "@/api/services/genreService";
import Button from "@/components/common/Button";
import SingerCard from "@/components/common/SingerCard";
import { SearchBar } from "@/components/common";
import { useLocation, useNavigate } from "react-router";
import type { SearchData } from "@/components/common/SearchBar";
import FilterSidebar, {
  type FilterState,
} from "@/components/pageComponents/SearchResults/FIlterSidebar";
import { useLanguage } from "@/i18n/LanguageContext";
import { genreName } from "@/i18n/localNames";

import type { Singer } from "@/api/services/singerService";

const PRICE_SLIDER_MAX = 75000;

// "YYYY-MM-DD" in Saudi time, the timezone singers' availability is kept in.
const riyadhDate = (offsetDays = 0) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(
    new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000)
  );

// The date filter as a range the API checks singer availability against (null = any date).
const getAvailabilityRange = (filters: FilterState): { from: string; to: string } | null => {
  switch (filters.active) {
    case "Today":
      return { from: riyadhDate(), to: riyadhDate() };
    case "Tomorrow":
      return { from: riyadhDate(1), to: riyadhDate(1) };
    case "This Week":
      return { from: riyadhDate(), to: riyadhDate(6) };
    default:
      return filters.customDate ? { from: filters.customDate, to: filters.customDate } : null;
  }
};

const SearchResults: React.FC = () => {
  const { t, language } = useLanguage();
  // Applied filters
  const [filters, setFilters] = useState<FilterState>({
    priceRange: { min: 0, max: 75000 },
    eventTypes: [],
    genres: [],
    cityId: "",
    minRating: 0,
    active: "Custom Dates",
    customDate: "",
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [query, setQuery] = useState<Pick<SearchData, "singerName">>({
    singerName: "",
  });
  const navigate = useNavigate();
  const location = useLocation();
  
  const [apiSingers, setApiSingers] = useState<Singer[]>([]);
  const [loading, setLoading] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    genreService
      .getAllGenres()
      .then((res) => setGenres(res.genres || []))
      .catch((err) => console.error("Failed to fetch genres:", err));
  }, []);

  const getGenreLabels = (singer: Singer) =>
    (singer.genreIds || []).map((id) => genreName(genres.find((g) => g.genreId === id)?.label || id, language)).join(", ");

  // Fetch wishlist on mount
  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const wishlistData = await singerService.getWishlist();
      setWishlist(wishlistData);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      // Silently fail - user might not be logged in
    }
  };

  // Fetch singers from API
  useEffect(() => {
    fetchSingers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.singerName, filters]);

  // Every filter is applied by the API (see getAllSingersHandler), so results come back final.
  const fetchSingers = async () => {
    try {
      setLoading(true);
      const range = getAvailabilityRange(filters);
      const response = await singerService.searchSingers({
        name: query.singerName || undefined,
        cityId: filters.cityId || undefined,
        // A singer who doesn't offer this category is excluded from the response entirely (see
        // getAllSingersHandler) — not just deprioritized — so no client-side filtering is needed.
        eventCategory: filters.eventTypes.length > 0 ? filters.eventTypes[0] : undefined,
        // Comma-separated genreIds, OR-matched — a singer with ANY selected genre is included.
        genre: filters.genres.length > 0 ? filters.genres.join(",") : undefined,
        minPrice: filters.priceRange.min > 0 ? filters.priceRange.min : undefined,
        // The slider's top end means "no upper limit".
        maxPrice: filters.priceRange.max < PRICE_SLIDER_MAX ? filters.priceRange.max : undefined,
        minRating: filters.minRating > 0 ? filters.minRating : undefined,
        availableFrom: range?.from,
        availableTo: range?.to,
        limit: 200,
      });
      setApiSingers(response.singers || []);
    } catch (error) {
      console.error("Failed to fetch singers:", error);
      setApiSingers([]);
    } finally {
      setLoading(false);
    }
  };

  // The API applies every filter, so its results are the list to show.
  const filteredItems = apiSingers;

  // A singer's cheapest priced category — used as their "starting from" price when no category
  // filter is active. When a category filter *is* active, the backend already returns that
  // category's specific price as matchedCategoryPrice (see getMinCategoryPrice fallback below).
  const getMinCategoryPrice = (it: Singer): number => {
    const prices = Object.values(it.categoryPricing || {}).map((entry) => entry.price);
    return prices.length > 0 ? Math.min(...prices) : 0;
  };

  const getDisplayPrice = (it: Singer): number =>
    it.matchedCategoryPrice != null ? it.matchedCategoryPrice : getMinCategoryPrice(it);

  const [visibleCount, setVisibleCount] = useState(6);

  // Reset pagination when applied filters/search change
  useEffect(() => {
    setVisibleCount(6);
  }, [filters, query]);

  // Apply initial query from URL params (e.g., coming from Home search)
  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    const s = sp.get("s") || "";
    const date = sp.get("date") || "";
    const genreParam = sp.get("genre") || "";
    if (s) {
      setQuery({ singerName: s });
    }
    if (date) {
      setFilters((prev) => ({ ...prev, active: "Custom Dates", customDate: date }));
    }
    // Pre-selects the genre filter when arriving from the Home page's "Browse by Genre" cards.
    if (genreParam) {
      setFilters((prev) => ({ ...prev, genres: [genreParam] }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  // Calculate number of active filters
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.priceRange.min !== 0 || filters.priceRange.max !== PRICE_SLIDER_MAX) count++;
    if (filters.eventTypes.length > 0) count++;
    if (filters.genres.length > 0) count++;
    if (filters.cityId) count++;
    if (filters.minRating > 0) count++;
    if (filters.active !== "Custom Dates" || filters.customDate) count++;
    return count;
  }, [filters]);

  return (
    <div className="custom-container pb-16">
      <div className="w-full flex justify-between items-center gap-4">
        <SearchBar
          onSearch={(data) => {
            setQuery({ singerName: data.singerName });
            if (data.date) {
              setFilters((prev) => ({ ...prev, active: "Custom Dates", customDate: data.date }));
            }
          }}
        />
      </div>

      {/* Filter Sidebar Component */}
      <FilterSidebar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />

      {/* Heading */}
      <div className="mt-10 flex flex-col lg:flex-row justify-between items-center">
        <h2 className="heading-5 text-[#1C1C1C]">
          {t("searchResults.heading", {
            count: filteredItems.length,
            location: query.singerName ? `"${query.singerName}"` : t("searchResults.you"),
          })}
        </h2>
        {/* Filters pill */}
        <button
          onClick={() => setIsFilterOpen(true)}
          className="cursor-pointer inline-flex items-center justify-end gap-2 rounded-xl bg-white px-4 py-3 shadow border border-[#EBE4FF] relative"
        >
          <Filter className="h-4 w-4 text-[#2E1B4D]" />
          <span className="text-sm font-semibold text-[#2E1B4D]">{t("common.filters")}</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="mt-6">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}
        
        {!loading && (
          <>
            {/* Results grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.slice(0, visibleCount).map((it) => {
                const name = it.name || t("common.artist");
                const genre = getGenreLabels(it) || t("common.artist");

                return (
                  <SingerCard
                    key={it.userId}
                    singerId={it.userId}
                    images={it.photoUrls?.length > 0 ? it.photoUrls : undefined}
                    name={name}
                    serviceTitle={genre}
                    isInWishlist={wishlist.includes(it.userId)}
                    responseTimeHours={it.responseTimeHours}
                    onViewDetails={() => navigate(`/singers/${it.userId}`)}
                    price={getDisplayPrice(it) || undefined}
                    isPriceForSelectedCategory={it.matchedCategoryPrice != null}
                  />
                );
              })}
              <div className="col-span-full flex justify-center mt-6">
                {visibleCount < filteredItems.length && (
                  <Button
                    variant="secondary"
                    size="large"
                    onClick={() =>
                      setVisibleCount((c) => Math.min(filteredItems.length, c + 4))
                    }
                    className="px-6 py-3 rounded-full bg-primary text-white text-lg font-semibold shadow-[0_8px_24px_rgba(55,21,82,0.25)] hover:shadow-[0_10px_28px_rgba(55,21,82,0.35)] transition-shadow"
                  >
                    {t("common.showMore")}
                  </Button>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
