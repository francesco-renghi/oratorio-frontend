import { Facebook, Instagram, Youtube } from "lucide-react";
import { SOCIAL } from "@/lib/content";

const ICONS = { facebook: Facebook, instagram: Instagram, youtube: Youtube };

export const SocialLinks = ({ dark = false, testid, className = "" }) => (
  <div className={`flex gap-3 ${className}`}>
    {SOCIAL.map((s) => {
      const Icon = ICONS[s.key];
      return (
        <a
          key={s.key}
          data-testid={`${testid}-${s.key}`}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.label} dell’Oratorio PerDiQua`}
          className={`h-11 w-11 rounded-full grid place-items-center border-2 transition-colors duration-300 ${dark ? "border-zinc-600 text-white hover:bg-white hover:text-[#121316] hover:border-white" : "border-[#19191B] text-[#19191B] hover:bg-[#19191B] hover:text-white"}`}
        >
          <Icon className="h-5 w-5" />
        </a>
      );
    })}
  </div>
);
