import type { SVGProps } from "react";

export type SunnyMood = "happy" | "cheer" | "think" | "calm";

interface SunnyProps extends SVGProps<SVGSVGElement> {
  mood?: SunnyMood;
  /** Accessible name; omit when purely decorative. */
  title?: string;
}

/**
 * Sunny, the LearnAble mascot and logo mark: a warm sun with a green sprout,
 * because learning grows at its own pace. Four moods cover the app's moments:
 * happy (default), cheer (correct / complete), think (try again), calm (rest).
 */
export function Sunny({ mood = "happy", title, ...rest }: SunnyProps) {
  return (
    <svg viewBox="0 0 120 120" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...rest}>
      {title && <title>{title}</title>}
      {/* sprout */}
      <path d="M60 30 C60 22 60 18 60 12" stroke="#2E7A55" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M60 18 C48 6 34 10 34 18 C42 26 54 24 60 18 Z" fill="#7FCFA4" stroke="#2E7A55" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 14 C72 2 88 6 88 14 C80 22 66 20 60 14 Z" fill="#7FCFA4" stroke="#2E7A55" strokeWidth="3" strokeLinejoin="round" />
      {/* face */}
      <circle cx="60" cy="72" r="42" fill="#F28C28" />
      <circle cx="60" cy="72" r="42" fill="none" stroke="#B04C08" strokeOpacity="0.25" strokeWidth="3" />
      <ellipse cx="48" cy="56" rx="12" ry="7" fill="#FFF8EF" opacity="0.28" transform="rotate(-20 48 56)" />
      {/* cheeks */}
      <circle cx="37" cy="83" r="6.5" fill="#FF6F6F" opacity="0.35" />
      <circle cx="83" cy="83" r="6.5" fill="#FF6F6F" opacity="0.35" />
      {/* eyes */}
      {mood === "cheer" ? (
        <g stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M41 70 Q47 62 53 70" />
          <path d="M67 70 Q73 62 79 70" />
        </g>
      ) : mood === "calm" ? (
        <g stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M41 68 Q47 74 53 68" />
          <path d="M67 68 Q73 74 79 68" />
        </g>
      ) : (
        <g fill="#2B2A33">
          <circle cx="47" cy={mood === "think" ? 64 : 67} r="5.5" />
          <circle cx="73" cy={mood === "think" ? 64 : 67} r="5.5" />
          <circle cx="49" cy={mood === "think" ? 62 : 65} r="1.8" fill="#FFF8EF" />
          <circle cx="75" cy={mood === "think" ? 62 : 65} r="1.8" fill="#FFF8EF" />
        </g>
      )}
      {/* mouth */}
      {mood === "cheer" ? (
        <path d="M44 82 Q60 102 76 82 Z" fill="#2B2A33" stroke="#2B2A33" strokeWidth="3" strokeLinejoin="round" />
      ) : mood === "think" ? (
        <path d="M52 88 Q60 84 68 88" stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M46 84 Q60 96 74 84" stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
}
