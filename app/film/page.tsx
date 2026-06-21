import { films } from "@/data/films";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Film — Paper Company™",
  description: "Short films and internal communications from a company that does not exist.",
};

export default function FilmPage() {
  const available = films.filter((f) => f.status === "available");
  const comingSoon = films.filter((f) => f.status === "coming-soon");
  const archived = films.filter((f) => f.status === "archived");

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          Internal Communications / Short Film Division
        </p>
        <h1 className="text-3xl md:text-4xl font-serif mb-2">Film</h1>
        <p className="text-xs font-mono text-gray-400">
          Short films, orientation videos, and internal communications from a company that does not exist.
        </p>
      </div>

      {/* Available */}
      {available.length > 0 && (
        <section className="mb-16">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
            Now Screening
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {available.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </section>
      )}

      {/* Coming Soon */}
      {comingSoon.length > 0 && (
        <section className="mb-16">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
            In Production
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {comingSoon.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </section>
      )}

      {/* Archived */}
      {archived.length > 0 && (
        <section className="mb-16">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
            Archive
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {archived.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

function FilmCard({ film }: { film: (typeof films)[number] }) {
  const isAvailable = film.status === "available";

  return (
    <div className={`border border-gray-200 bg-white ${!isAvailable ? "opacity-70" : ""}`}>
      {/* Vertical video placeholder — 9:16 aspect ratio */}
      <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
        {isAvailable && film.embedUrl ? (
          <iframe
            src={film.embedUrl}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : isAvailable && film.videoSrc ? (
          <video
            src={film.videoSrc}
            className="absolute inset-0 w-full h-full object-cover"
            controls
            playsInline
          />
        ) : (
          <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center gap-2">
            <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">
              {film.status === "coming-soon" ? "In Production" : "[No footage on file]"}
            </p>
            {film.duration && (
              <p className="text-[9px] font-mono text-gray-200">
                {film.duration}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
              {film.companyName ?? "Paper Company Inc."}
            </p>
            <h3 className="text-sm font-serif leading-snug">{film.title}</h3>
            {film.titleJa && (
              <p className="text-[11px] font-mono text-gray-400 mt-0.5">{film.titleJa}</p>
            )}
          </div>
          {film.duration && (
            <span className="text-[10px] font-mono text-gray-300 shrink-0 mt-0.5">
              {film.duration}
            </span>
          )}
        </div>

        <p className="text-xs text-gray-500 leading-relaxed mt-2">
          {film.description}
        </p>

        {film.tags && film.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {film.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-mono text-gray-300 border border-gray-100 px-1.5 py-0.5 uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {film.status === "coming-soon" && (
          <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest mt-3">
            Release date: {film.publishedAt ?? "TBD"}
          </p>
        )}
      </div>
    </div>
  );
}
