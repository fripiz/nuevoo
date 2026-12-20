import { SITE_NAME, SOCIAL_LINKS } from "@/lib/site";

// N'affiche que les réseaux renseignés dans site.config.ts.
export function SocialLinks({ className = "" }: { className?: string }) {
  const { facebook, instagram } = SOCIAL_LINKS;
  if (!facebook && !instagram) return null;
  return (
    <div className={`social ${className}`}>
      {facebook && (
        <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label={`Facebook de ${SITE_NAME} (nouvel onglet)`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z" />
          </svg>
        </a>
      )}
      {instagram && (
        <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${SITE_NAME} (nouvel onglet)`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="17.5" cy="6.5" r="1.2" />
          </svg>
        </a>
      )}
    </div>
  );
}
