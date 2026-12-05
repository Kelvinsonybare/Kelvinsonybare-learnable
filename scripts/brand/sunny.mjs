// Sunny geometry as SVG strings (mirrors src/components/brand/Sunny.tsx), with
// full-colour and single-colour (mono) variants for the logo pack.
export function sunnyInner(mood = "happy", mono = null) {
  const ink = mono ?? "#2B2A33", orange = mono ?? "#F28C28", leaf = mono ?? "#7FCFA4", stem = mono ?? "#276B4A";
  const hole = mono ? (mono === "#FFFFFF" ? "#2B2A33" : "#FFFFFF") : "#FFF8EF";
  // In mono, the face features are knocked out of the solid sun.
  const featureColor = mono ? hole : ink;
  const parts = [
    `<path d="M60 30 C60 22 60 18 60 12" stroke="${stem}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
    `<path d="M60 18 C48 6 34 10 34 18 C42 26 54 24 60 18 Z" fill="${leaf}" stroke="${stem}" stroke-width="3" stroke-linejoin="round"/>`,
    `<path d="M60 14 C72 2 88 6 88 14 C80 22 66 20 60 14 Z" fill="${leaf}" stroke="${stem}" stroke-width="3" stroke-linejoin="round"/>`,
    `<circle cx="60" cy="72" r="42" fill="${orange}"/>`,
  ];
  if (!mono) parts.push(
    `<circle cx="60" cy="72" r="42" fill="none" stroke="#B04C08" stroke-opacity="0.25" stroke-width="3"/>`,
    `<ellipse cx="48" cy="56" rx="12" ry="7" fill="#FFF8EF" opacity="0.28" transform="rotate(-20 48 56)"/>`,
    `<circle cx="37" cy="83" r="6.5" fill="#FF6F6F" opacity="0.35"/>`,
    `<circle cx="83" cy="83" r="6.5" fill="#FF6F6F" opacity="0.35"/>`,
  );
  const eyeY = mood === "think" ? 64 : 67;
  if (mood === "cheer") parts.push(`<g stroke="${featureColor}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M41 70 Q47 62 53 70"/><path d="M67 70 Q73 62 79 70"/></g>`);
  else if (mood === "calm") parts.push(`<g stroke="${featureColor}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M41 68 Q47 74 53 68"/><path d="M67 68 Q73 74 79 68"/></g>`);
  else parts.push(`<circle cx="47" cy="${eyeY}" r="5.5" fill="${featureColor}"/><circle cx="73" cy="${eyeY}" r="5.5" fill="${featureColor}"/>` + (mono ? "" : `<circle cx="49" cy="${eyeY - 2}" r="1.8" fill="#FFF8EF"/><circle cx="75" cy="${eyeY - 2}" r="1.8" fill="#FFF8EF"/>`));
  if (mood === "cheer") parts.push(`<path d="M44 82 Q60 102 76 82 Z" fill="${featureColor}" stroke="${featureColor}" stroke-width="3" stroke-linejoin="round"/>`);
  else if (mood === "think") parts.push(`<path d="M52 88 Q60 84 68 88" stroke="${featureColor}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
  else parts.push(`<path d="M46 84 Q60 96 74 84" stroke="${featureColor}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
  return parts.join("");
}
export const sunnySvg = (mood = "happy", mono = null, size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"${size ? ` width="${size}" height="${size}"` : ""}>${sunnyInner(mood, mono)}</svg>`;
