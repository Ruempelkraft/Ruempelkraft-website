
import logo from './logo.png';

export default function ServicePage({ service }) {
  return (
    <div className="min-h-screen bg-black text-white">

      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-2xl font-black text-yellow-400">
            RümpelKraft
          </a>
          <a
            href="/#leistungen"
            className="rounded-2xl border border-yellow-400 px-4 py-2 text-sm font-bold text-yellow-400 hover:bg-yellow-400 hover:text-black"
          >
            Zurück
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">

        <a
          href="/#leistungen"
          className="text-sm text-zinc-400 hover:text-yellow-400"
        >
          ← Alle Leistungen
        </a>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <div className="mb-6 text-6xl">
              {service.icon}
            </div>

            <h1 className="text-4xl font-black text-yellow-400 md:text-6xl">
              {service.title}
            </h1>

            <p className="mt-6 text-xl text-zinc-300">
              {service.description}
            </p>
          </div>

          <img
            src={logo}
            alt="RümpelKraft Logo"
            className="mx-auto max-h-80 rounded-3xl object-contain shadow-[0_0_60px_rgba(250,204,21,0.3)]"
          />

        </div>

        <section className="mt-20">
          <h2 className="text-3xl font-black">
            Unsere Leistungen im Detail
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            {service.items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <span className="text-xl font-bold text-yellow-400">
                  ✓
                </span>
                <span className="text-lg">{item}</span>
              </div>
            ))}

          </div>
        </section>

        {service.images.length > 0 && (
          <section className="mt-20">

            <h2 className="text-3xl font-black text-yellow-400">
              Unsere bisherigen Arbeiten
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {service.images.map((image, index) => (
                <figure
                  key={index}
                  className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900"
                >
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-64 w-full object-cover transition hover:opacity-80"
                    />
                  </a>

                  <figcaption className="p-4 text-zinc-300">
                    {image.alt}
                  </figcaption>
                </figure>
              ))}

            </div>
          </section>
        )}

        <section className="mt-20 rounded-3xl border border-yellow-400/30 bg-zinc-900 p-8 text-center md:p-12">

          <h2 className="text-3xl font-black text-yellow-400">
            Interesse an unserer Leistung?
          </h2>

          <p className="mt-4 text-zinc-400">
            Kontaktieren Sie uns für ein kostenloses und
            unverbindliches Angebot.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <a
              href={'mailto:info@ruempelkraft.at?subject=' + encodeURIComponent('Anfrage: ' + service.title)}
              className="rounded-2xl bg-yellow-400 px-6 py-4 font-bold text-black"
            >
              Angebot anfragen
            </a>

            <a
              href="tel:+436641666474"
              className="rounded-2xl border border-yellow-400 px-6 py-4 font-bold text-yellow-400"
            >
              Jetzt anrufen
            </a>

          </div>
        </section>

      </main>

      <footer className="border-t border-zinc-800 px-6 py-8 text-center text-zinc-400">
        RümpelKraft – Wir Packen An
        <p className="mt-2">Graz & Umgebung</p>
      </footer>

      <a
        href={'https://wa.me/436641666474?text=' + encodeURIComponent('Hallo RümpelKraft! Ich interessiere mich für ' + service.title)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 px-5 py-4 font-bold text-white shadow-2xl"
      >
        💬 WhatsApp
      </a>

    </div>
  );
}
