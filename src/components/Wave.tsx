export type SectionTone = "beige" | "brown-light" | "orange" | "dark";

// Séparateur ondulé : le fond reprend la section du dessus, la vague celle du dessous.
export function Wave({ from, to }: { from: SectionTone; to: SectionTone }) {
  return (
    <div className={`wave tone-${from}`} aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path
          className={`wave__fill fill-${to}`}
          d="M0 24c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v24H0Z"
        />
      </svg>
    </div>
  );
}
