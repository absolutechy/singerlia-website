import { SearchBar } from "@/components/common";
import { Dot } from "lucide-react";
import { useNavigate } from "react-router";
import SocialIcons from "./SocialIcons";
import VerifiedArtistsLogo from "./VerifiedArtists";
import { useSiteSettings } from "@/lib/useSiteSettings";
import { useLanguage } from "@/i18n/LanguageContext";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const userCount = useSiteSettings()?.userCount;
  return (
    <div className="px-5">
      <SearchBar
        onSearch={(data) => {
          const params = new URLSearchParams();
          if (data.singerName) params.set("s", data.singerName);
          if (data.date) params.set("date", data.date);
          // You can expand to pass city/duration/pricing if needed
          navigate(`/search?${params.toString()}`);
        }}
      />
      {userCount && (
        <div className="flex flex-col lg:flex-row gap-x-2 items-center justify-center mt-5 lg:mt-10 outfit text-center">
          <span>{t("hero.registeredUsers", { count: userCount.toLocaleString("en-US") })}</span>
          <Dot size={40} />
          <span>{t("hero.trusted")}</span>
        </div>
      )}
      <SocialIcons className="justify-center sm:gap-x-5 mt-10 lg:mt-14" />
      <VerifiedArtistsLogo />
    </div>
  );
};

export default Hero;
