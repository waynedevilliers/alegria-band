import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Datenschutz | Alegría!',
  description: 'Datenschutzerklärung von Alegría!',
};

export default function Datenschutz() {
  return (
    <main className="min-h-screen bg-cream px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-ink">Datenschutzerklärung</h1>

        <div className="mt-12 space-y-8 text-ink/80">
          <section>
            <h2 className="text-xl font-semibold text-ink">1. Allgemeine Informationen und Verantwortlicher</h2>
            <div className="mt-4 space-y-2">
              <p>
                Ihre Privatsphäre ist uns wichtig. Diese Datenschutzerklärung informiert Sie darüber, wie
                Ihre Daten auf dieser Website behandelt werden.
              </p>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website ist Gerd &quot;Benno&quot; Hofmann
                (siehe{' '}
                <Link href="/impressum" className="text-sangria underline underline-offset-2">
                  Impressum
                </Link>
                ), E-Mail:{' '}
                <a href="mailto:benno-hofmann@t-online.de" className="text-sangria underline underline-offset-2">
                  benno-hofmann@t-online.de
                </a>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">2. Hosting und Server-Log-Daten</h2>
            <div className="mt-4 space-y-2">
              <p>
                <strong>Keine aktive Datenerfassung durch Formulare:</strong>
              </p>
              <p>
                Diese Website enthält keine Kontaktformulare, die Ihre persönlichen Daten erfassen oder
                speichern. Die Kontaktaufnahme erfolgt ausschließlich über E-Mail (mailto-Links) und
                Telefon.
              </p>

              <p className="mt-4">
                <strong>Hosting bei Vercel:</strong>
              </p>
              <p>
                Diese Website wird bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA,
                gehostet. Beim Aufruf der Website verarbeitet Vercel automatisch technisch notwendige Daten,
                insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Seite und
                Angaben zu Ihrem Browser. Diese Daten werden benötigt, um die Website auszuliefern und ihre
                Sicherheit und Stabilität zu gewährleisten. Rechtsgrundlage ist unser berechtigtes Interesse an
                einem sicheren und zuverlässigen Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
              <p>
                Dabei können Daten in die USA übertragen werden. Vercel ist nach dem EU-US Data Privacy
                Framework zertifiziert; für diese Übermittlung besteht damit ein Angemessenheitsbeschluss der
                EU-Kommission (Art. 45 DSGVO). Weitere Informationen:{' '}
                <a href="https://vercel.com/legal/privacy-notice" className="text-sangria underline underline-offset-2">
                  Datenschutzhinweise von Vercel
                </a>
                .
              </p>

              <p className="mt-4">
                <strong>Schriftarten:</strong>
              </p>
              <p>
                Die Schriftarten dieser Website werden von unserem eigenen Server geladen. Es wird dabei keine
                Verbindung zu Google Fonts oder anderen Anbietern hergestellt.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">
              3. Eingebettete Inhalte: YouTube-Videos
            </h2>
            <div className="mt-4 space-y-2">
              <p>
                Auf dieser Website können Sie Videos von YouTube ansehen. Anbieter ist die Google Ireland
                Limited, Gordon House, Barrow Street, Dublin 4, Irland.
              </p>
              <ul className="mt-2 list-inside list-disc space-y-2 ml-2">
                <li>
                  <strong>Vor dem Klick:</strong> Es wird nur ein Vorschaubild angezeigt, das auf unserem
                  eigenen Server gespeichert ist. Es besteht keine Verbindung zu YouTube, und es werden keine
                  Cookies gesetzt.
                </li>
                <li>
                  <strong>Nach dem Klick:</strong> Erst wenn Sie ein Video starten, wird es über
                  youtube-nocookie.com geladen. Dabei werden Daten wie Ihre IP-Adresse an YouTube übertragen,
                  und YouTube kann Informationen in Ihrem Browser speichern. Daten können dabei auch in die USA
                  übermittelt werden; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert.
                </li>
              </ul>
              <p className="mt-4">
                Rechtsgrundlage ist Ihre Einwilligung durch das Starten des Videos (Art. 6 Abs. 1 lit. a DSGVO,
                § 25 Abs. 1 TDDDG). Wenn Sie kein Video starten, werden keine Daten an YouTube übertragen.
                Weitere Informationen:{' '}
                <a href="https://policies.google.com/privacy" className="text-sangria underline underline-offset-2">
                  Datenschutzerklärung von Google
                </a>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">4. Cookies</h2>
            <div className="mt-4 space-y-2">
              <p>
                Diese Website setzt keine Cookies und speichert keine Daten in Ihrem Browser. Sie verwendet
                keine Analyse- oder Tracking-Dienste. Deshalb ist kein Cookie-Banner erforderlich. Eine Ausnahme
                sind nur die YouTube-Videos, nachdem Sie sie selbst gestartet haben (siehe Abschnitt 3).
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">5. Ihre Rechte</h2>
            <div className="mt-4 space-y-2">
              <p>
                Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung
                (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20
                DSGVO) und Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Eine erteilte Einwilligung können
                Sie jederzeit für die Zukunft widerrufen. Wenden Sie sich dazu an{' '}
                <a href="mailto:benno-hofmann@t-online.de" className="text-sangria underline underline-offset-2">
                  benno-hofmann@t-online.de
                </a>
                .
              </p>
              <p>
                Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
                Zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Postfach 1349, 91504
                Ansbach.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">6. Änderungen dieser Datenschutzerklärung</h2>
            <div className="mt-4 space-y-2">
              <p>
                Wir behalten uns das Recht vor, diese Datenschutzerklärung jederzeit zu aktualisieren. Die
                neueste Version wird immer auf dieser Seite verfügbar sein.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-sand/50 pt-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sangria hover:underline">
            ← Zur Startseite
          </Link>
        </div>
      </div>
    </main>
  );
}
