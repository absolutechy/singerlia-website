import axiosInstance from '../axiosInstance';

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'twitter'
  | 'tiktok'
  | 'pinterest'
  | 'youtube'
  | 'threads'
  | 'linkedin';

// Admin-managed in the portal under Site Settings.
export interface SocialLink {
  platform: SocialPlatform;
  enabled: boolean;
  url: string;
}

// A real customer review of a singer.
export interface Testimonial {
  reviewId: string;
  name: string;
  rating: number;
  comment: string;
}

export interface PlatformNumbers {
  customers: number;
  artists: number;
  completedEvents: number;
  cities: number;
  reviews: number;
  averageRating: number;
}

export interface SiteSettingsResponse {
  message: string;
  settings: {
    socialLinks: SocialLink[];
    showRating: boolean;
    showTestimonials: boolean;
    showNumbers: boolean;
    showFounder: boolean;
    founder: Record<'en' | 'ar', { quote: string; name: string; role: string }>;
  };
  // Platform-wide average; null when switched off or there are no reviews yet.
  rating: { average: number; count: number } | null;
  // Empty when switched off or there are none yet.
  testimonials: Testimonial[];
  // Registered customers and artists; null when switched off or below the admin's minimum.
  userCount: number | null;
  // Live platform figures; null when switched off.
  numbers: PlatformNumbers | null;
}

const siteSettingsService = {
  /**
   * GET /api/site-settings
   */
  getSiteSettings: async (): Promise<SiteSettingsResponse> => {
    const response = await axiosInstance.get<SiteSettingsResponse>('/site-settings');
    return response.data;
  },
};

export default siteSettingsService;
