import { Button } from "@/components/common";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSiteSettings } from "@/lib/useSiteSettings";
import React from "react";
import { useNavigate } from "react-router";
import founderImage from "@/assets/images/common/co-founder.png"

// Switched on in the portal under Site Settings, which also holds the co-founder quote.
const Welcome: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const settings = useSiteSettings()?.settings;

  if (!settings?.showFounder) return null;

  const founder = settings.founder[language];

  return (
    <div className="w-full bg-primary text-white">
      <div className="custom-container py-10 lg:py-28 px-10 lg:px-24 flex flex-col lg:flex-row justify-between">
        <div className="w-fit space-y-6">
          <h1 className="font-bold text-4xl lg:text-7xl leading-none max-w-xl">
            {t("home.welcomeTitle")}
          </h1>
          <p className="text-lg">{t("home.welcomeSubtitle")}</p>
          <p className="text-lg max-w-md">
            {t("home.welcomeBody")}
          </p>
          <Button
            variant="primary"
            size="large"
            className="flex items-center gap-2 col-span-2 mb-5 lg:mb-0"
            onClick={() => navigate("/auth/singer-signup")}
          >
            <p className="font-medium">{t("home.listYourSpace")}</p>
          </Button>
        </div>
        <div className="bg-white text-black rounded-2xl max-w-md p-5">
          <div className="w-full h-64 rounded-xl bg-primary">
            <img src={founderImage} alt="Welcome" className="w-full h-full object-cover rounded-xl" />
          </div>
          <p className="font-semibold text-2xl my-10 max-w-sm">
            “{founder.quote}”
          </p>
          <p className="font-semibold">{founder.name}</p>
          <p>{founder.role}</p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
