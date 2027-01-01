import React from "react";
import type { PlatformNumbers } from "@/api/services/siteSettingsService";
import { useSiteSettings } from "@/lib/useSiteSettings";
import { useLanguage, type TranslationKey } from "@/i18n/LanguageContext";

type Highlight = {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: React.ReactNode;
};

type Stat = {
  key: keyof PlatformNumbers;
  labelKey: TranslationKey;
  icon: React.ReactNode;
};

const highlightCards: Highlight[] = [
  {
    titleKey: "home.customerCardTitle",
    descriptionKey: "home.customerCardBody",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 19.5a7.5 7.5 0 0 1 15 0"
        />
      </svg>
    ),
  },
  {
    titleKey: "home.artistCardTitle",
    descriptionKey: "home.artistCardBody",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9 18 6-6-4-4-6 6v4h4Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m13 6 2-2 3 3-2 2M16 9l1.5 1.5"
        />
      </svg>
    ),
  },
];

const growthStats: Stat[] = [
  {
    key: "reviews",
    labelKey: "home.statReviews",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4.5 14.09 9l4.91.36-3.72 3.12 1.17 4.77-4.45-2.68-4.45 2.68 1.17-4.77-3.72-3.12L9.91 9 12 4.5Z"
        />
      </svg>
    ),
  },
  {
    key: "customers",
    labelKey: "home.statCustomers",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3.75h16.5M3.75 9h16.5M3.75 14.25h16.5M3.75 19.5h16.5"
        />
      </svg>
    ),
  },
  {
    key: "averageRating",
    labelKey: "home.statAverageRating",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m0 0 3.75-3.75M12 18 8.25 14.25"
        />
      </svg>
    ),
  },
  {
    key: "cities",
    labelKey: "home.statCities",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2.25c-3.589 0-6.5 2.91-6.5 6.5 0 4.875 6.5 12.5 6.5 12.5s6.5-7.625 6.5-12.5c0-3.59-2.911-6.5-6.5-6.5Z"
        />
        <circle cx="12" cy="9" r="2.25" />
      </svg>
    ),
  },
  {
    key: "completedEvents",
    labelKey: "home.statEventsCompleted",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 4.5h10.5V19.5H6.75V4.5Z"
        />
        <path d="M9 3.75h6v1.5H9zM9 18.75h6v1.5H9z" />
      </svg>
    ),
  },
  {
    key: "artists",
    labelKey: "home.statVerifiedArtists",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9.75 12 2.25 2.25 4.5-4.5"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 4.5h9l1.5 4.5h-12l1.5-4.5Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 9h12v10.5H6V9Z"
        />
      </svg>
    ),
  },
];

const MissionGrowth: React.FC = () => {
  const { t } = useLanguage();
  const numbers = useSiteSettings()?.numbers;
  // A figure with nothing to count yet is left out rather than shown as 0
  const visibleStats = growthStats.filter((stat) => numbers?.[stat.key]);

  return (
    <div className="w-full bg-white">
      <div className="custom-container px-6 py-10 lg:py-24 lg:px-24 space-y-20">
        <section className="space-y-8">
          <h2 className="font-bold text-4xl lg:text-6xl text-primary">{t("home.missionTitle")}</h2>
          
          {/* For Customers Section */}
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_600px]">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary">
                {t("home.forCustomers")}
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">
                {t("home.forCustomersBody")}
              </p>
            </div>
            
            {/* Customer Card */}
            <div className="flex items-start gap-4 rounded-2xl bg-primary p-6 text-white shadow-lg">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                {highlightCards[0].icon}
              </div>
              <div className="space-y-2">
                <p className="text-xl font-semibold">{t(highlightCards[0].titleKey)}</p>
                <p className="text-sm text-white/90 leading-relaxed">{t(highlightCards[0].descriptionKey)}</p>
              </div>
            </div>
          </div>

          {/* For Artists Section */}
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_600px]">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary">
                {t("home.forArtists")}
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">
                {t("home.forArtistsBody")}
              </p>
            </div>
            
            {/* Singer Card */}
            <div className="flex items-start gap-4 rounded-2xl bg-primary p-6 text-white shadow-lg">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                {highlightCards[1].icon}
              </div>
              <div className="space-y-2">
                <p className="text-xl font-semibold">{t(highlightCards[1].titleKey)}</p>
                <p className="text-sm text-white/90 leading-relaxed">{t(highlightCards[1].descriptionKey)}</p>
              </div>
            </div>
          </div>
        </section>
        {numbers && visibleStats.length > 0 && (
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="font-bold text-4xl lg:text-6xl text-primary">{t("home.growthTitle")}</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {visibleStats.map((stat) => (
              <div key={stat.key} className="w-full sm:w-64 rounded-2xl p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#B8860B33] text-[#B8860B] shadow">
                  {stat.icon}
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  {stat.key === "averageRating"
                    ? numbers.averageRating.toFixed(1)
                    : numbers[stat.key].toLocaleString("en-US")}
                </p>
                <p className="text-sm text-gray-600">{t(stat.labelKey)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-gray-300 pt-10">
            <p className="mx-auto max-w-3xl text-center text-base text-gray-700">
              {t("home.growthMission")}
            </p>
          </div>
        </section>
        )}
      </div>
    </div>
  );
};

export default MissionGrowth;
