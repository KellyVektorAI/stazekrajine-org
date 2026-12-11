import { pageMetadata } from "@/lib/seo";
import { PageData } from "@/components/PageData";
import { PageHero, Section } from "@/components/Section";



const projects = [
  {
    title: "Mreža staza Krajine",
    tag: "Infrastruktura",
    description:
      "Digitalno mapiranje postojećih planinarskih, biciklističkih i pješačkih staza u regiji, uz postavljanje jasne i ujednačene signalizacije na terenu.",
  },
  {
    title: "Edukacija ruralnih domaćinstava i iznajmljivača",
    tag: "Edukacija",
    description:
      "Radionice i mentorstvo za mala domaćinstva i iznajmljivače smještaja o digitalnom prihvatu gostiju — od online prisustva do komunikacije i rezervacija.",
  },
  {
    title: "Održivi turistički registar regije",
    tag: "Digitalizacija",
    description:
      "Cilj inicijative je objediniti provjerene podatke o stazama i lokalnoj ponudi. Postojeći vodiči dostupni su na KrajinaTour.ba.",
  },
];

export const metadata = pageMetadata("/projekti", "Projekti održivog turizma u Krajini", "Od Banjalučke transverzale do vodiča za Šipovo: pogledajte turističke projekte, rezultate terenskog rada i mogućnosti uključivanja.");

export default function ProjektiPage() {
  return (
    <>
      <PageData path="/projekti" title="Projekti i inicijative" />
      <PageHero
        eyebrow="Projekti i inicijative"
        title="Konkretni koraci ka održivom turizmu Krajine"
        description="Naši projekti povezuju teren, zajednicu i digitalne alate — od signalizacije na stazama do edukacije domaćinstava i javnog registra ponude."
      />

      <Section title="KrajinaTour – regionalni pilot">
        <p>Prvi pilot povezuje lokalne vodiče, mapu i planer putovanja. Primjer objavljenog sadržaja je banjalučka transverzala od Mejdana do Šibova.</p>
        <div className="mt-4 flex flex-wrap gap-5 font-semibold underline">
          <a href="https://krajinatour.ba/banjalucka-transverzala/">Vodič za transverzalu</a>
          <a href="https://www.krajinatour.org/">Otvorite planer putovanja</a>
          <a href="/clanstvo?interes=staza">Predložite dopunu s terena</a>
        </div>
      </Section>
      <Section title="Susret u hotelu Bosna">
        <p>Udruženje je u Banjoj Luci organizovalo predstavljanje turističkih potencijala Krajine uz prezentacije i projekciju promotivnog filma.</p>
        <a className="mt-4 inline-block font-semibold underline" href="https://krajinatour.ba/krajina-tour-odrzan-specijalni-dogadjaj-u-hotelu-bosna/">Pogledajte izvještaj sa događaja</a>
      </Section>
      <Section title="Tri pogleda na okolinu Šipova">
        <div className="grid gap-6 text-base leading-7 text-forest-800 md:grid-cols-2">
          <p>Rukavci Janja, pećinske dvorane i ostaci Sokograda traže različite informacije za obilazak. Na Janjskim otokama čitaocu znači opis prolaza uz vodu. Kod Vaganske pećine važno je provjeriti prilaz i mogućnost posjete, dok kod Sokograda pomaže opis staze kroz područje Sokočnice.</p>
          <p>Naša tri izdvojena vodiča možete otvoriti s naslovne stranice. Za dopunu pojedinog vodiča navedite naziv mjesta i dio opisa na koji se vaše zapažanje odnosi.</p>
        </div>
      </Section>
      <Section title="Inicijative za saradnju">
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.title}
              className="flex flex-col rounded-2xl border border-forest-100 bg-white p-6"
            >
              <span className="inline-block w-fit rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-700">
                {p.tag}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-forest-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="muted"
        title="Grantovi i podrška"
        description="Sekcija namijenjena donatorima, EU fondovima i lokalnim samoupravama koji žele podržati projekte udruženja."
      >
        <div className="rounded-2xl border border-forest-100 bg-white p-8">
          <p className="text-forest-700 leading-relaxed">
            Otvoreni smo za saradnju sa donatorima, programima EU fondova i
            lokalnim samoupravama koje prepoznaju vrijednost održivog
            turizma za razvoj regije. Ukoliko predstavljate organizaciju koja
            može podržati naše projekte — finansijski, stručno ili kroz
            partnerstvo — javite nam se putem stranice{" "}
            <a href="/clanstvo" className="font-semibold text-forest-700 underline">
              Članstvo i kontakt
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
