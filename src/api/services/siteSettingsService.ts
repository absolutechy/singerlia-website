import axiosInstance from '../axiosInstance';

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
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

interface SiteSettingsResponse {
  message: string;
  settings: { socialLinks: SocialLink[] };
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
