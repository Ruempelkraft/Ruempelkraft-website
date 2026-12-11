
import logo from './logo.png';
import { services } from './services';
import ServicePage from './ServicePage';

export default function RuempelkraftWebsite() {

  const path = window.location.pathname.replace(/\/+$/, '');

  const selectedService = services.find(
    (service) => path === '/leistungen/' + service.id
  );

  if (selectedService) {
    return <ServicePage service={selectedService} />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">

      <header className="border-b border-zinc-800 bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-6">

          <a href="/">
            <h1 className="text-lg font-black text-yellow-400 md:text-2xl">
              RümpelKraft
            </h1>
            <p className="text-sm text-zinc-400">
              ruempelkraft.at
            </p>
          </a>

          <a
            href="mailto:info@ruempelkraft.at?subject=Angebot%20anfragen"
            className="rounded-2xl bg-yellow-400 px-5 py-2 text-sm font-bold text-black shadow-[0_0_25px_rgba(250,204,21,0.9)] transition hover:scale-105"
          >
            Angebot anfragen
          </a>

        </div>
      </header>

      <section className="bg-gradient-to-br from-black via-zinc-900 to-black">

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:gap-12 md:py-24 lg:grid-cols-2 lg:items-center">

          <div>

            <div className="mb-6 inline-flex whitespace-nowrap rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-2 text-[clamp(9px,3.2vw,14px)] font-medium text-yellow-400 md:px-4 md:text-sm">
              Schnell • Zuverlässig • Professionell
            </div>

            <h2 className="text-[clamp(24px,8vw,48px)] font-black leading-tight md:text-6xl">
              RümpelKraft
              <span className="block whitespace-nowrap text-yellow-400">
                Wir Packen An
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg text-zinc-400">
              Ihr zuverlässiger Partner für Entrümpelungen,
              Kleintransporte, Montagearbeiten, Hausbetreuung,
              Gartenservice und Winterdienst in Graz und Umgebung.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#kontakt"
                className="rounded-2xl bg-yellow-400 px-6 py-4 font-bold text-black shadow-[0_0_25px_rgba(250,204,21,0.9)] transition hover:scale-105"
              >
                Kostenloses Angebot
              </a>

              <a
                href="tel:+436641666474"
                className="rounded-2xl border border-zinc-700 px-6 py-4 font-semibold hover:border-yellow-400 hover:text-yellow-400"
              >
                Jetzt anrufen
              </a>

            </div>
          </div>

          <div className="flex w-full min-w-0 items-center justify-center">
            <img
              src={logo}
              alt="RümpelKraft Logo"
              className="mx-auto block h-auto w-full max-w-[500px] rounded-[32px] bg-black p-4 object-contain shadow-[0_0_60px_rgba(250,204,21,0.5)]"
            />
          </div>

        </div>
      </section>

      <section
        id="leistungen"
        className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24"
      >

        <div className="max-w-2xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-400">
            Unsere Leistungen
          </p>

          <h3 className="mt-3 whitespace-nowrap text-[clamp(18px,6.5vw,36px)] font-black md:text-4xl">
            Alles aus einer Hand
          </h3>

          <p className="mt-4 text-zinc-400">
            Entdecken Sie unsere vielseitigen Dienstleistungen.
          </p>

        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => (

            <a
              key={service.id}
              href={'/leistungen/' + service.id}
              className="group flex flex-col rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]"
            >

              <div className="mb-5 text-5xl">
                {service.icon}
              </div>

              <h4 className="text-2xl font-bold text-yellow-400">
                {service.title}
              </h4>

              <p className="mb-8 mt-3 text-zinc-400">
                {service.text}
              </p>

              <span className="mt-auto rounded-xl bg-yellow-400 px-5 py-3 text-center font-bold text-black transition group-hover:bg-yellow-300">
                Mehr erfahren →
              </span>

            </a>

          ))}

        </div>
      </section>

      <section
        id="kontakt"
        className="border-t border-zinc-800 bg-black py-24"
      >

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h3 className="text-5xl font-black text-yellow-300">
            Jetzt kostenlos anfragen
          </h3>

          <div className="mt-10 grid gap-4 md:grid-cols-3">

            <a
              href="tel:+436641666474"
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:scale-105 hover:border-yellow-300"
            >
              <p className="text-sm uppercase text-zinc-400">
                Telefon
              </p>
              <p className="mt-3 text-2xl font-bold text-yellow-300">
                +43 664 1666474
              </p>
            </a>

            <a
              href="mailto:info@ruempelkraft.at"
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:scale-105 hover:border-yellow-300"
            >
              <p className="text-sm uppercase text-zinc-400">
                E-Mail
              </p>
              <p className="mt-3 break-all text-2xl font-bold text-yellow-300">
                info@ruempelkraft.at
              </p>
            </a>

            <a
              href="https://maps.google.com/?q=Graz"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:scale-105 hover:border-yellow-300"
            >
              <p className="text-sm uppercase text-zinc-400">
                Standort
              </p>
              <p className="mt-3 text-2xl font-bold text-yellow-300">
                Graz & Umgebung
              </p>
            </a>

          </div>
        </div>
      </section>

      <a
        href="https://wa.me/436641666474"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-500 px-5 py-4 text-white shadow-2xl transition hover:scale-105 hover:bg-green-600"
      >
        <span className="text-2xl">💬</span>
        <span className="hidden font-semibold md:inline">WhatsApp</span>
      </a>

    </div>
  );
}
