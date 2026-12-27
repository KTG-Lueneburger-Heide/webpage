import { HeaderTransparencyBorder } from "@/components/visuals/header";
import rawTrainingsData from "@/data/trainingszeiten.yaml";

type TrainingItem = {
  trainingstyp: string;
  trainingstag: string;
  trainingszeit: string;
  ort: string;
  altersklasse: string;
  geschlect?: string;
  addresse: string;
};

const WOCHENTAGE = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

export default function ZeitenPage() {
  const rawTrainingszeiten = (rawTrainingsData as TrainingItem[]) || [];

  // Doppelte Einträge automatisch herausfiltern
  const trainings = rawTrainingszeiten.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (t) =>
          t.trainingstyp === item.trainingstyp &&
          t.trainingstag === item.trainingstag &&
          t.trainingszeit === item.trainingszeit &&
          t.ort === item.ort &&
          t.addresse === item.addresse &&
          t.altersklasse === item.altersklasse
      )
  );

  // Nach Trainingstag gruppieren
  const groupedByDay = trainings.reduce<Record<string, TrainingItem[]>>(
    (acc, item) => {
      if (!acc[item.trainingstag]) {
        acc[item.trainingstag] = [];
      }
      acc[item.trainingstag].push(item);
      return acc;
    },
    {}
  );

  // Gruppen nach fester Wochentags-Reihenfolge sortieren
  const sortedDays = Object.entries(groupedByDay).sort(([tagA], [tagB]) => {
    const indexA = WOCHENTAGE.indexOf(tagA);
    const indexB = WOCHENTAGE.indexOf(tagB);

    // Falls ein unbekannter Wert in der YAML steht, ans Ende schieben
    return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
  });

  // Google Maps Routen-URL generieren
  const getGoogleMapsRouteUrl = (ort: string, addresse: string) => {
    const params = new URLSearchParams({
      api: "1",
      destination: `${ort}, ${addresse}`,
    });

    const baseUrl = ["https:/", "www.google.com", "maps", "dir", ""].join("/");
    return `${baseUrl}?${params.toString()}`;
  };

  return (
    <div className="w-screen min-h-screen landscape:parallax-trainingszeiten portrait:trainingszeiten-portrait pt-20 lg:pt-32 pb-20 text-center">
      <div>
        <h2 className="title inline-block">Trainingszeiten</h2>
      </div>
      <HeaderTransparencyBorder />

      <div className="text-left max-w-5xl w-full mx-auto lg:px-10 px-5 mt-8 relative animate-blend-in animation-delay-400">
        {sortedDays.map(([tag, einheiten]) => (
          <div key={tag} className="mb-10">
            <h3 className="text-2xl font-bold text-oxford-blue-200 border-b border-lipstick-200/40 pb-2 mb-4">
              {tag}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {einheiten.map((t, i) => (
                <div
                  key={i}
                  className="bg-oxford-blue-900/75 border border-lipstick-200/20 rounded-xl p-5 text-white shadow-lg"
                >
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <h4 className="font-bold text-lg text-lipstick-200">
                      {t.trainingstyp}
                    </h4>
                    <span className="text-xs uppercase tracking-wider bg-lipstick-800 px-2.5 py-1 rounded-full shrink-0">
                      {t.altersklasse}
                    </span>
                  </div>

                  <table className="w-full text-sm text-gray-200 border-collapse">
                    <tbody>
                      <tr className="border-b border-lipstick-200/10">
                        <th className="py-1.5 pr-4 text-left font-semibold text-white w-24 align-top">
                          Zeit
                        </th>
                        <td className="py-1.5">{t.trainingszeit} Uhr</td>
                      </tr>
                      <tr className="border-b border-lipstick-200/10">
                        <th className="py-1.5 pr-4 text-left font-semibold text-white align-top">
                          Ort
                        </th>
                        <td className="py-1.5">{t.ort}</td>
                      </tr>
                      <tr>
                        <th className="py-1.5 pr-4 text-left font-semibold text-white align-top">
                          Adresse
                        </th>
                        <td className="py-1.5">
                          <a
                            href={getGoogleMapsRouteUrl(t.ort, t.addresse)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Route in Google Maps öffnen"
                            className="inline-flex items-center gap-1.5 text-lipstick-200 hover:text-white underline decoration-lipstick-200/50 hover:decoration-white transition-colors"
                          >
                            <span>{t.addresse}</span>
                            <svg
                              xmlns="http://w3.org"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
