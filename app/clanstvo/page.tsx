import { pageMetadata } from "@/lib/seo";
import { PageData } from "@/components/PageData";
import { PageHero, Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";



export const metadata = pageMetadata("/clanstvo", "Članstvo, volontiranje i prijava staze", "Javite se Udruženju Staze Krajine u Banjoj Luci za članstvo, volontiranje ili partnerstvo. Pošaljite opis lokacije, dopunu vodiča ili prijedlog staze.");

export default async function ClanstvoPage({ searchParams }: PageProps<"/clanstvo">) {
  const { interes } = await searchParams;
  const initialInterest = interes === "partnerstvo" ? "Partnerstvo" : interes === "staza" ? "Prijava lokacije/staze" : "Članstvo";
  return (
    <>
      <PageData path="/clanstvo" title="Članstvo i kontakt" type="ContactPage" />
      <PageHero
        eyebrow="Članstvo i kontakt"
        title="Postanite dio mreže Staze Krajine"
        description="Popunite formu ispod ukoliko želite postati član, volontirati, ostvariti partnerstvo ili prijaviti lokaciju/stazu koju bismo trebali uključiti u mapiranje."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 rounded-2xl border border-forest-100 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-forest-900">
              Prijava interesa
            </h2>
            <p className="mt-2 text-sm text-forest-700">
              Za prijavu staze upišite naziv najbližeg naselja, opišite prilaz i dodajte poveznicu na kartu ako je imate. Za volontiranje navedite područje koje poznajete i kako biste se željeli uključiti. Polja sa zvjezdicom su obavezna.
            </p>
            <div className="mt-6">
              <ContactForm key={initialInterest} initialInterest={initialInterest} />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-forest-100 bg-forest-50 p-6">
              <h3 className="font-semibold text-forest-900">
                Zvanični kontakt
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-medium text-forest-500">Sjedište</dt>
                  <dd className="text-forest-900">{siteConfig.address}</dd>
                </div>
                <div>
                  <dt className="font-medium text-forest-500">
                    Opšti upiti
                  </dt>
                  <dd>
                    <a
                      className="text-forest-700 underline"
                      href={`mailto:${siteConfig.infoEmail}`}
                    >
                      {siteConfig.infoEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-forest-500">
                    Članstvo i partnerstva
                  </dt>
                  <dd>
                    <a
                      className="text-forest-700 underline"
                      href={`mailto:${siteConfig.contactEmail}`}
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-forest-500">Kancelarija</dt>
                  <dd><a className="text-forest-700 underline" href="tel:+38751891193">+387 51 891 193</a></dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-forest-500">
                Napomena: e-mail adrese su aktivne i stabilne, dok se zvanični
                Google Workspace nalozi udruženja aktiviraju.
              </p>
            </div>

            <div className="rounded-2xl border border-forest-100 bg-white p-6">
              <h3 className="font-semibold text-forest-900">
                Zašto se prijaviti?
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-forest-700">
                <li>• Direktno doprinosite očuvanju i razvoju staza Krajine.</li>
                <li>• Povezujete se sa lokalnim zajednicama i partnerima.</li>
                <li>
                  • Vaša ponuda ili lokacija postaje vidljiva kroz digitalne
                  kanale udruženja.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
