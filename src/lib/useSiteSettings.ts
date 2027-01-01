import { useEffect, useState } from "react";
import siteSettingsService, {
  type SiteSettingsResponse,
} from "@/api/services/siteSettingsService";

// Shared by every component on the page, so the settings are only fetched once per visit.
let request: Promise<SiteSettingsResponse> | undefined;

// Website settings managed in the portal under Site Settings; null until loaded (or on failure).
export const useSiteSettings = () => {
  const [data, setData] = useState<SiteSettingsResponse | null>(null);

  useEffect(() => {
    request ??= siteSettingsService.getSiteSettings();
    request.then(setData).catch((error) => {
      request = undefined;
      console.error("Failed to load site settings:", error);
    });
  }, []);

  return data;
};
