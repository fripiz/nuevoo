import { mapsUrl } from "@/lib/fidelityapp";

// Adresse d'un événement, avec l'épingle rouge d'une carte : ouvre Google Maps.
export function EventAddress({ address, className = "" }: { address: string; className?: string }) {
  return (
    <a
      href={mapsUrl(address)}
      target="_blank"
      rel="noopener noreferrer"
      className={`event-address ${className}`.trim()}
      aria-label={`${address} (voir sur la carte, nouvel onglet)`}
    >
      <svg className="event-address__pin" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Z"
          fill="#D93025"
        />
        <circle cx="12" cy="9" r="2.6" fill="#fff" />
      </svg>
      <span>{address}</span>
    </a>
  );
}
