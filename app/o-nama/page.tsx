import { pageMetadata } from "@/lib/seo";
import { PageData } from "@/components/PageData";
import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";



const team = [
  { image: "/tim/nikola.webp", name: "Nikola Macan", role: "Predsjednik Udruženja", phone: "+387 63 584 536" },
  { image: "/tim/igor.webp", name: "Igor Kelečević", role: "Osnivač i autor", phone: "+387 65 210 302" },
  { image: "/tim/tamara.webp", name: "Tamara Mirnić", role: "Sekretar Udruženja", phone: "+387 66 927 522" },
];

export const metadata = pageMetadata("/o-nama", "O Udruženju i ljudima na terenu", "Upoznajte tim Staza Krajine u Banjoj Luci, način prikupljanja lokalnih priča i saradnju s KrajinaTour.ba i kompanijom Kelly Vektor AI.");

export default function AboutPage() {
  return (
    <>
      <PageData path="/o-nama" title="O nama" type="AboutPage" />
      <section className="bg-forest-50 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <span className="inline-block rounded-full bg-forest-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700">
            O nama
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl md:text-5xl">
            Udruženje građana Staze Krajine
          </h1>
          <p className="mt-4 text-lg text-forest-700">
            Nevladina, neprofitna organizacija posvećena razvoju održivog
            turizma i digitalizaciji lokalne zajednice u regiji Krajina.
          </p>
        </div>
      </section>



      <Section title="Kako bilježimo znanje s terena">
        <div className="grid gap-6 text-base leading-7 text-forest-800 md:grid-cols-2">
          <p>Dobar opis staze počinje onim što mještanin primijeti, a posjetilac lako previdi: gdje se silazi s puta, kako se zove rukavac ili na kojem račvanju nedostaje oznaka. Zato uz prijedlog tražimo mjesto, opis i datum zapažanja. Fotografija s prepoznatljivim detaljem pomaže nam da razumijemo na koji se dio puta informacija odnosi.</p>
          <p>Na portalu KrajinaTour.ba putnici čitaju vodiče. Na ovoj stranici možete upoznati ljude koji prikupljaju lokalne priče i javiti se ako imate dopunu, stariji zapis ili fotografiju za koju možete navesti autora.</p>
        </div>
      </Section>
      <Section title="Misija i vizija">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-forest-900">Misija</h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-700">
              Razvijati, promovisati i digitalizovati održivi turizam u Krajini
              kroz mapiranje i uređenje staza, podršku lokalnim zajednicama i
              povezivanje tradicije sa modernim digitalnim alatima.
            </p>
          </div>
          <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-forest-900">Vizija</h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-700">
              Krajina prepoznata kao regija održivog outdoor turizma u Bosni i
              Hercegovini, u kojoj lokalne zajednice imaju koristi od očuvanja
              prirodnog i kulturnog naslijeđa.
            </p>
          </div>
        </div>
      </Section>



      <Section title="Digitalni projekti i povezani portali" tone="muted">
        <div className="mx-auto max-w-4xl space-y-5 text-forest-800 leading-7">
          <p>
            Udruženje građana „Staze Krajine“ posvećeno je promociji prirode, kulturne baštine, održivog turizma i saradnje sa lokalnim zajednicama. Digitalni portali pomažu da informacije o destinacijama i projektima budu pristupačnije.
          </p>
          <ul className="list-disc space-y-3 pl-6">
            <li><a className="font-semibold underline" href="https://krajinatour.ba/">KrajinaTour.ba</a> — urednički turistički vodiči, lokalne priče, destinacije i smještaj.</li>
            <li><a className="font-semibold underline" href="https://krajinatour.org/">KrajinaTour.org</a> — interaktivne mape i planer putovanja; pojedine integracije uvode se postepeno.</li>
            <li><a className="font-semibold underline" href="https://kellyvektor.tech/">KellyVektor.tech</a> — poslovni portal zasebne tehnološke kompanije „Kelly Vektor AI“ d.o.o., partnera na određenim digitalnim projektima.</li>
            <li><a className="font-semibold underline" href="https://www.krajinaquest.tech/">KrajinaQuest</a> — igre i kvizovi o mjestima i baštini Krajine.</li>
          </ul>
          <p>
            Udruženje i Kelly Vektor AI d.o.o. su zasebna pravna lica. Udruženje prikuplja i provjerava rute, priče i fotografije s terena. Kelly Vektor AI razvija i održava softver, planer i asistenta Krajišnik AI. Krajina je prvi pilot regionalne AI mreže.
          </p>
          <p>
            Za upoznavanje aktivnosti udruženja posjetite <Link className="font-semibold underline" href="/projekti">Projekte</Link>, a za članstvo, volontiranje i saradnju <Link className="font-semibold underline" href="/clanstvo">Članstvo i kontakt</Link>.
          </p>
        </div>
      </Section>

      <Section title="Vodstvo i tim" tone="muted">
        <div className="grid gap-6 sm:grid-cols-3">
          {team.map((m) => (
            <div
              key={m.name}
              className="flex flex-col items-center rounded-2xl border border-forest-100 bg-white p-6 text-center shadow-sm"
            >
              <Image src={m.image} alt={m.name} width={160} height={160} className="rounded-full" />
              <h3 className="mt-4 font-semibold text-forest-900">{m.name}</h3>
              <p className="text-sm font-medium text-forest-600">{m.role}</p>
              <a className="mt-2 text-sm text-forest-700 underline" href={`tel:${m.phone.replace(/ /g, "")}`}>{m.phone}</a>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
