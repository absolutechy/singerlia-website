import { Button } from "@/components/common";
import React from "react";
import { Star } from "lucide-react";
import SocialIcons from "@/components/pageComponents/Home/SocialIcons";
import { useSiteSettings } from "@/lib/useSiteSettings";
import logo from "@/assets/images/common/logolia.png";
import { useLanguage } from "@/i18n/LanguageContext";

const quickLinks = [
  { key: "header.home", href: "/" },
  { key: "header.artistsListing", href: "/search" },
  { key: "footer.aboutUs", href: "/#about" },
  { key: "footer.contactUs", href: "/contact" },
  { key: "footer.testimonials", href: "/#reviews" },
];
const artistLinks = [
  { key: "footer.joinPlatform", href: "/auth/singer-signup" },
  { key: "footer.successStories", href: "/#artists" },
];
const supportLinks = [
  { key: "footer.helpCenter", href: "/contact" },
  { key: "footer.contactSupport", href: "/contact" },
  { key: "footer.terms", href: "/terms-and-conditions" },
  { key: "footer.policy", href: "/privacy-policy" },
];

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const siteSettings = useSiteSettings();
  const rating = siteSettings?.rating;
  const visibleQuickLinks = siteSettings?.testimonials.length
    ? quickLinks
    : quickLinks.filter((link) => link.key !== "footer.testimonials");

  const renderRating = (visibility: string) =>
    rating && (
      <div className={`${visibility} items-center gap-2 text-[#FFD700]`}>
        <div className="flex items-center gap-1 text-sm">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-4 w-4 text-[#FFD700] ${star <= Math.round(rating.average) ? "fill-[#FFD700]" : ""}`}
              strokeWidth={1.2}
            />
          ))}
          <span className="ms-2 font-semibold" dir="ltr">{rating.average.toFixed(1)} / 5</span>
        </div>
        <span className="text-xs">{t("footer.ratingReviews", { count: rating.count })}</span>
      </div>
    );

  return (
    <footer className="mt-24 w-full bg-primary text-white">
      <div className="custom-container px-6 py-20 lg:px-24">
        <div className="flex flex-col gap-10 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            {renderRating("md:flex hidden")}
            <h2 className="max-w-2xl text-2xl font-semibold text-[#FFD700] md:text-3xl">
              {t("footer.heading")}
            </h2>
          </div>
          <div className="flex w-full flex-col gap-4 md:max-w-lg">
            {renderRating("flex md:hidden")}
            <div className="flex flex-col lg:flex-row items-center gap-2 rounded-2xl lg:border border-white/20 lg:bg-white/40 p-1 pr-1 lg:shadow-sm">
              <input
                className="h-12 flex-1 my-3 rounded-2xl bg-transparent py-6 px-10 text-sm text-white border border-white/20 lg:border-none placeholder:text-white/40 focus:outline-none"
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                aria-label={t("footer.emailPlaceholder")}
              />
              <Button variant="primary" size="large" type="button">
                <p className="font-normal text-base normal-case">
                  {t("footer.subscribe")}
                </p>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 text-sm text-white/80 md:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))]">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="Singerlia logo"
                className="h-16 w-16 rounded-full border border-white/15 bg-white/5 p-3"
              />
              <p className="text-2xl font-semibold tracking-wide text-white">
                Singerlia
              </p>
            </div>
            <p>Lia Premier Real Estate & Creative Investments <br></br> ليابريمييرر للاستثمارات العقارية والإبداعية </p>
            <p className="max-w-sm text-sm text-white/70">
              {t("footer.description")}
            </p>
            <SocialIcons iconClassName="rounded-full bg-white transition hover:opacity-80" />
          </div>
          <div className="space-y-4">
            <p className="text-base font-semibold text-white">{t("footer.quickLinks")}</p>
            <ul className="space-y-3">
              {visibleQuickLinks.map((link) => (
                <li key={link.key}>
                  <a className="transition hover:text-[#FFD700]" href={link.href}>
                    {t(link.key as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-base font-semibold text-white">{t("footer.forArtists")}</p>
            <ul className="space-y-3">
              {artistLinks.map((link) => (
                <li key={link.key}>
                  <a className="transition hover:text-[#FFD700]" href={link.href}>
                    {t(link.key as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-base font-semibold text-white">{t("footer.helpSupport")}</p>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.key}>
                  <a className="transition hover:text-[#FFD700]" href={link.href}>
                    {t(link.key as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-center text-xs text-white/60">
          {t("footer.copyright", { year: new Date().getFullYear() })} &nbsp; <br className="block sm:hidden" /> ليابريمييرر للاستثمارات العقارية والإبداعية
        </p>
      </div>
    </footer>
  );
};

export default Footer;
