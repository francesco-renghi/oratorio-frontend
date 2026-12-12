import { Facebook, Instagram, Youtube } from "lucide-react";
import { SOCIAL } from "@/lib/content";

const ICONS = { facebook: Facebook, instagram: Instagram, youtube: Youtube };

export const SocialIconLink = ({ icon: Icon, href, label, testid, dark = false, external = false }) => (
  <a
    data-testid={testid}
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-label={label}
    className={`h-11 w-11 rounded-full grid place-items-center border-2 transition-colors duration-300 ${dark ? "border-zinc-600 text-white hover:bg-white hover:text-[#121316] hover:border-white" : "border-[#19191B] text-[#19191B] hover:border-[color:var(--site-social-hover,#19191B)] hover:bg-[color:var(--site-social-hover,#19191B)] hover:text-[color:var(--site-social-hover-text,white)]"}`}
  >
    <Icon aria-hidden="true" className="h-5 w-5" />
  </a>
);

export const SocialLinks = ({ dark = false, testid, className = "" }) => (
  <div className={`flex gap-3 ${className}`}>
    {SOCIAL.map((s) => (
      <SocialIconLink
        key={s.key}
        icon={ICONS[s.key]}
        testid={`${testid}-${s.key}`}
        href={s.url}
        label={`${s.label} dell’Oratorio PerDiQua`}
        dark={dark}
        external
      />
    ))}
  </div>
);
