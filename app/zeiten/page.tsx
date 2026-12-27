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
                        <td className="py-1.5">{t.addresse}</td>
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
