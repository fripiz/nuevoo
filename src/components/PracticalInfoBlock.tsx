import type { PracticalInfo } from "@/lib/fidelityapp";
import { closureLines, hasHours, hoursLines } from "@/lib/hours";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/draft";
import { ToConfirm } from "@/components/ToConfirm";
import { manque } from "@/lib/site";
import { site } from "@/site.config";

// Adresse, horaires, fermetures et itinéraire. Les infos saisies par le
// commerçant dans FidélityApp (bloc « Infos pratiques ») sont prioritaires ;
// sinon, celles de site.config.ts.
export function PracticalInfoBlock({ info }: { info: PracticalInfo | null }) {
  const c = site.contact;
  const address = info?.address || c.adresse;
  const postalCode = info?.postalCode || c.codePostal;
  const city = info?.city || c.villeAdresse;
  const phone = info?.phone || PHONE;
  const email = info?.email || EMAIL;
  const destination = c.gps ? `${c.gps.lat},${c.gps.lng}` : `${address}, ${postalCode} ${city}`;
  const itinerary = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  const closures = closureLines(info);

  return (
    <div className="practical">
      <div className="practical__col">
        <h3>Adresse</h3>
        <p>
          {manque(address) ? <ToConfirm /> : address}
          <br />
          {postalCode} {city}
        </p>
        <p>
          <a className="btn btn--outline btn--small" href={itinerary} target="_blank" rel="noopener noreferrer">
            Itinéraire<span className="sr-only"> (Google Maps, nouvel onglet)</span>
          </a>
        </p>
      </div>
      <div className="practical__col">
        <h3>Horaires</h3>
        {hasHours(info) ? (
          <ul>
            {hoursLines(info).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : (
          <p>
            <ToConfirm fallback="Horaires sur demande.">[horaires : à saisir dans FidélityApp → Infos pratiques]</ToConfirm>
          </p>
        )}
        {info?.hoursNote && <p>{info.hoursNote}</p>}
        {closures.map((line) => (
          <p key={line} className="practical__closure">
            {line}
          </p>
        ))}
      </div>
      <div className="practical__col">
        <h3>Contact</h3>
        <p>
          <a href={phone === PHONE ? PHONE_HREF : `tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          <br />
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </div>
  );
}
