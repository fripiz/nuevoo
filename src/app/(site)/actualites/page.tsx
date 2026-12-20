import type { Metadata } from "next";
import { NewsGallery } from "@/components/NewsGallery";
import { formatDate, getLatestNews } from "@/lib/fidelityapp";
import { LIEU, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Actualités",
  description: `Nouveautés, événements et vie de ${SITE_NAME} à ${LIEU} : toutes nos actualités.`,
  alternates: { canonical: "/actualites" },
};

export default async function NewsPage() {
  const news = await getLatestNews();

  return (
    <section className="section tone-beige page">
      <div className="container">
        <h1 className="page__title">Actualités</h1>

        {news.length > 0 ? (
          <ul className="news-list">
            {news.map((item) => (
              <li key={item.id}>
                <article className="news-item">
                  {(item.images?.length ?? 0) > 0 && <NewsGallery images={item.images ?? []} title={item.title} />}
                  <div className="news-item__body">
                    <time dateTime={item.publishedAt} className="news-item__date">
                      {formatDate(item.publishedAt, { day: "numeric", month: "long", year: "numeric" })}
                    </time>
                    <h2 className="news-item__title">{item.title}</h2>
                    {item.content && <p className="news-item__text">{item.content}</p>}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">Aucune actualité pour le moment.</p>
        )}
      </div>
    </section>
  );
}
