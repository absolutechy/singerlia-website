import { useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import { cityArabicName, cityName } from "@/i18n/localNames";
import type { SelectOption } from "./Select";

interface Props {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
}

// The dataset spells cities with transliteration marks ("‘Abāssah"); fold those away so typing
// "abassah" or "riyadh" still finds them.
const fold = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’'`ʿʾ]/g, "")
    // Arabic vowel marks and hamzas, so "ابها" finds "أبها".
    .replace(/[\u064b-\u065f]/g, "")
    .toLowerCase()
    .trim();

const MAX_RESULTS = 50;

// City picker with a real text input, so it can be searched on phones too (a dropdown list can
// only be type-searched with a physical keyboard). Options keep the server's order, which lists
// well-known cities first.
export default function CitySearchSelect({ label, options, value, onChange, placeholder, disabled, error, className }: Props) {
  const { t, dir, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const indexed = useMemo(
    () =>
      options.map((option) => ({
        value: option.value,
        label: cityName({ id: option.value, name: option.label }, language),
        // Searchable in both languages, whichever one is displayed.
        keys: [fold(option.label), fold(cityArabicName(option.value))],
      })),
    [options, language]
  );
  const selectedLabel = indexed.find((option) => option.value === value)?.label || "";

  const matches = useMemo(() => {
    const needle = fold(query);
    if (!needle) return indexed.slice(0, MAX_RESULTS);
    const starts = (option: { keys: string[] }) => option.keys.some((key) => key.startsWith(needle));
    const startsWith = indexed.filter(starts);
    const contains = indexed.filter((option) => !starts(option) && option.keys.some((key) => key.includes(needle)));
    return [...startsWith, ...contains].slice(0, MAX_RESULTS);
  }, [indexed, query]);

  const choose = (option: SelectOption) => {
    onChange(option.value);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  return (
    <div className="flex flex-col gap-1 w-full" dir={dir}>
      {label && <label className="heading-6 text-sm !font-normal text-start">{label}</label>}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-[#6F5D9E]" />
        <input
          ref={inputRef}
          type="text"
          autoComplete="off"
          disabled={disabled}
          value={open ? query : selectedLabel}
          placeholder={open ? t("serviceArea.search") : placeholder}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setOpen(false);
            setQuery("");
          }}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && matches[0]) {
              event.preventDefault();
              choose(matches[0]);
            } else if (event.key === "Escape") {
              inputRef.current?.blur();
            }
          }}
          className={cn(
            "w-full rounded-xl border border-[#E7DEFF] bg-[#F9F7FF] py-3 ps-9 pe-9 text-sm text-start text-[#2F1C4E] shadow-inner focus:border-[#B8860B] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
            error && "border-red-500",
            className
          )}
        />
        <ChevronDown className="pointer-events-none absolute top-1/2 -translate-y-1/2 end-3 h-4 w-4 text-[#6F5D9E]" />
        {open && (
          <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-[#D4D7E3] bg-white shadow-lg">
            {matches.length > 0 ? (
              matches.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    // mousedown fires before the input's blur, so the choice registers.
                    onMouseDown={(event) => {
                      event.preventDefault();
                      choose(option);
                    }}
                    className={cn(
                      "w-full px-3 py-2 text-start text-sm hover:bg-[#F7F4FF]",
                      option.value === value && "font-semibold text-primary"
                    )}
                  >
                    {option.label}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-sm text-[#6F5D9E]">{t("serviceArea.noResults")}</li>
            )}
          </ul>
        )}
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
