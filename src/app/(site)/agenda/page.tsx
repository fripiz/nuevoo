import type { Metadata } from "next";
import { EventAddress } from "@/components/EventAddress";
import { formatDate, getUpcomingEvents } from "@/lib/fidelityapp";
import { LIEU, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agenda",
  description: `Les prochains événements et rendez-vous de ${SITE_NAME} à ${LIEU}.`,
  alternates: { canonical: "/agenda" },
};

export default async function AgendaPage() {
  const events = await getUpcomingEvents();

  return (
    <section className="section tone-beige page">
      <div className="container">
        <h1 className="page__title">Notre agenda</h1>

        {events.length > 0 ? (
          <ul className="event-list">
            {events.map((event) => (
              <li key={event.id} className="event">
                <time dateTime={event.eventDate} className="event__date">
                  <span className="event__day">{formatDate(event.eventDate, { day: "numeric" })}</span>
                  <span className="event__month">{formatDate(event.eventDate, { month: "short" })}</span>
                </time>
                <div className="event__body">
                  <h2 className="event__title">{event.title}</h2>
                  {event.address && <EventAddress address={event.address} />}
                  <p className="event__weekday">
                    {formatDate(event.eventDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  {event.description && <p className="event__text">{event.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">Aucune date à venir pour le moment.</p>
        )}
      </div>
    </section>
  );
}
