import React, { useEffect, useMemo, useRef } from "react";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import type { Testimonial } from "@/api/services/siteSettingsService";
import { useSiteSettings } from "@/lib/useSiteSettings";
import { useLanguage } from "@/i18n/LanguageContext";

// The sliding rows repeat their cards to fill the width, which looks odd with only a few reviews,
// so those are shown as a plain row instead.
const MIN_REVIEWS_FOR_SLIDER = 6;

const sliderSettings = {
  modules: [Autoplay, FreeMode],
  freeMode: true,
  loop: true,
  speed: 6000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  slidesPerView: 1.1,
  spaceBetween: 24,
  breakpoints: {
    768: {
      slidesPerView: 2.5,
    },
    1024: {
      slidesPerView: 3.2,
    },
    1440: {
      slidesPerView: 3.8,
    },
  },
};

const createMarqueeSlides = (items: Testimonial[]) => {
  if (items.length === 0) return [];
  const repeats = Math.max(3, Math.ceil(12 / items.length));
  return Array.from({ length: repeats * items.length }, (_, index) => ({
    review: items[index % items.length],
    key: `${items[index % items.length].reviewId}-${index}`,
  }));
};

// Real customer reviews. Switched on in the portal under Site Settings; renders nothing while
// that is off or there are no reviews yet.
const Reviews: React.FC = () => {
  const { t, dir } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const testimonials = useSiteSettings()?.testimonials;
  const hasReviews = Boolean(testimonials?.length);

  const [topSlides, bottomSlides] = useMemo(() => {
    const items = testimonials ?? [];
    const half = Math.ceil(items.length / 2);
    return [createMarqueeSlides(items.slice(0, half)), createMarqueeSlides(items.slice(half))];
  }, [testimonials]);

  // The footer's "Testimonials" link lands here, but the section only exists once loaded.
  useEffect(() => {
    if (hasReviews && window.location.hash === "#reviews") {
      sectionRef.current?.scrollIntoView();
    }
  }, [hasReviews]);

  if (!testimonials || !hasReviews) return null;

  const renderCard = ({ name, rating, comment }: Testimonial) => {
    const displayName = name || t("home.reviewCustomerTitle");
    return (
      <div dir={dir} className="h-full rounded-3xl border border-[#EBE4FF] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-semibold text-[#3C1E66]">{displayName}</p>
            <div className="flex gap-0.5" role="img" aria-label={`${rating} / 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 text-[#B8860B] ${star <= Math.round(rating) ? "fill-[#B8860B]" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
        <p dir="auto" className="mt-4 line-clamp-6 text-sm leading-6 text-gray-600">
          {comment}
        </p>
      </div>
    );
  };

  return (
    <div ref={sectionRef} id="reviews" className="w-full bg-white scroll-mt-24">
      <div className="custom-container px-6 py-24 lg:px-24">
        <div className="mb-12 flex flex-col items-center gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-start">
          <div>
            <h2 className="font-bold text-4xl lg:text-6xl text-primary">
              {t("home.reviewsTitle")}
            </h2>
            <p className="mt-3 text-sm font-medium text-[#2357C5]">
              {t("home.reviewsSubtitle")}
            </p>
          </div>
        </div>

        {testimonials.length < MIN_REVIEWS_FOR_SLIDER ? (
          <div className="flex flex-wrap justify-center gap-6">
            {testimonials.map((review) => (
              <div key={review.reviewId} className="w-full max-w-[420px] lg:max-w-[360px]">
                {renderCard(review)}
              </div>
            ))}
          </div>
        ) : (
        <div className="space-y-10">
          <Swiper
            {...sliderSettings}
            className="swiper-marquee"
            dir="ltr"
            allowTouchMove={false}
          >
            {topSlides.map(({ review, key }) => (
              <SwiperSlide key={key} className="max-w-[420px]">
                {renderCard(review)}
              </SwiperSlide>
            ))}
          </Swiper>
          {bottomSlides.length > 0 && (
            <Swiper
              {...sliderSettings}
              className="swiper-marquee"
              dir="ltr"
              allowTouchMove={false}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: true,
                pauseOnMouseEnter: true,
              }}
            >
              {bottomSlides.map(({ review, key }) => (
                <SwiperSlide key={key} className="max-w-[420px]">
                  {renderCard(review)}
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
