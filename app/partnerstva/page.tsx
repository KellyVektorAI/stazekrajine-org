import { pageMetadata } from "@/lib/seo";
import { PageData } from "@/components/PageData";
import Link from "next/link";
import { PageHero, Section } from "@/components/Section";



const categories = [
  {
    title: "Gradovi, opštine i turističke organizacije (DMO)",
    description:
      "Saradnja na mapiranju staza, zajedničkoj promociji destinacije i integraciji u lokalne i regionalne turističke strategije.",
  },
  {
    title: "Lokalni ugostitelji, kampovi, vodiči i iznajmljivači opreme",
    description:
      "Uključivanje u turistički registar, zajedničke edukacije i digitalnu promociju ponude prema posjetiocima.",
  },
  {
    title: "Donatori i regionalne razvojne agencije",
    description:
      "Finansijska i stručna podrška projektima mapiranja staza, edukacije zajednice i digitalizacije turističke ponude.",
  },
];

const steps = [
  {
    title: "Prijava interesa",
    description: "Popunite formu na stranici Članstvo i kontakt i opišite kako biste željeli sarađivati.",
  },
  {
    title: "Razgovor i usklađivanje",
    description: "Kontaktiraćemo vas radi dogovora o konkretnom obliku saradnje i očekivanjima obje strane.",
  },
  {
    title: "Potpisivanje saradnje",
    description: "Dogovaramo okvir partnerstva (memorandum o razumijevanju, projektni dogovor i sl.).",
  },
  {
    title: "Zajednički rad na terenu",
    description: "Krećemo sa konkretnim aktivnostima — mapiranjem, edukacijom, promocijom ili podrškom.",
  },
];

export const metadata = pageMetadata("/partnerstva", "Partnerstva s lokalnim zajednicama i vodičima", "Predložite saradnju s Udruženjem Staze Krajine na mapiranju staza, predstavljanju lokalne baštine ili edukaciji domaćina.");

export default function PartnerstvaPage() {
  return (
    <>
      <PageData path="/partnerstva" title="Partnerstva i mreža" />
      <PageHero
        eyebrow="Partnerstva i mreža"
        title="Gradimo mrežu zajedno sa zajednicom"
        description="Partnerstva su temelj svih naših projekata — od lokalnih samouprava i turističkih organizacija do ugostitelja, donatora i razvojnih agencija."
      />

      <Section title="Tehnološki partner">
        <p>Kelly Vektor AI d.o.o. razvija mapu, planer i AI alate za KrajinaTour. Udruženje doprinosi lokalnim znanjem i provjerenim podacima s terena.</p>
        <a className="mt-4 inline-block font-semibold underline" href="https://www.kellyvektor.tech/case-study/krajinatour">Kako radi KrajinaTour pilot</a>
      </Section>
      <Section title="Kategorije partnera">
        <div className="grid gap-6 sm:grid-cols-3">
          {categories.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-forest-100 bg-white p-6"
            >
              <h3 className="font-semibold text-forest-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Šta poslati u prvom prijedlogu">
        <div className="grid gap-6 text-base leading-7 text-forest-800 md:grid-cols-2">
          <p>Ako predstavljate mjesnu zajednicu, opišite jednu stazu ili lokalitet na kojem želite raditi. Navedite šta već imate, na primjer skicu puta, fotografije ili kontakt osobe koja poznaje teren. Za zajednički obilazak dodajte okvirni period i mjesto polaska.</p>
          <p>Ako ste domaćin ili vodič, navedite područje u kojem radite, sezonske uslove i kako provjeriti podatke o vašoj ponudi. Tako razgovor možemo početi od konkretne lokacije i podijeliti zadatke.</p>
        </div>
      </Section>
      <Section title="Kako postati partner" tone="muted">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-forest-100 bg-white p-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 text-sm font-semibold text-sand-50">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold text-forest-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link
            href="/clanstvo?interes=partnerstvo"
            className="inline-block rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-[#ff8e29]"
          >
            Prijavi se kao partner
          </Link>
        </div>
      </Section>
    </>
  );
}
