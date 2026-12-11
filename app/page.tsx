import { pageMetadata } from "@/lib/seo";
import { PageData } from "@/components/PageData";
import { ConsentVideo } from "@/components/ConsentVideo";
import { channel } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/Section";

const guides = [
  {
    "title": "Janjske otoke",
    "alt": "Drvene kućice uz slapove rijeke Janj u Janjskim otokama",
    "image": "/vodici/janjske-otoke.webp",
    "url": "https://krajinatour.ba/janjske-otoke-sipovo/"
  },
  {
    "title": "Sokograd",
    "alt": "Sokograd i kanjon Sokočnice",
    "image": "/vodici/sokograd.webp",
    "url": "https://krajinatour.ba/sokograd-kanjon-sokocnice-sipovo/"
  },
  {
    "title": "Vaganska pećina",
    "alt": "Stalaktiti i stalagmiti u unutrašnjosti Vaganske pećine",
    "image": "/vodici/vaganska-pecina.webp",
    "url": "https://krajinatour.ba/vaganska-pecina/"
  }
];

const pillars = [
  {
    title: "Održivi & outdoor turizam",
    description:
      "Mapiramo, uređujemo i promovišemo planinarske, biciklističke i pješačke staze Krajine — uz jasnu signalizaciju i poštovanje prirode.",
    icon: "🥾",
  },
  {
    title: "Digitalizacija & promocija",
    description:
      "Povezujemo lokalne pružaoce usluga (smještaj, vodiče, iznajmljivače opreme) sa modernim turističkim kanalima i digitalnim alatima.",
    icon: "📡",
  },
  {
    title: "Lokalni razvoj & edukacija",
    description:
      "Podržavamo ruralni razvoj, mala domaćinstva i očuvanje kulturno-historijskog naslijeđa kroz edukaciju i zajedničke projekte.",
    icon: "🌾",
  },
];

export const metadata = pageMetadata("/", "Staze, priroda i baština Krajine", "Istražite Janjske otoke, Sokograd i Vagansku pećinu kroz vodiče KrajinaTour.ba. Upoznajte rad Udruženja Staze Krajine i predložite stazu.");

export default function Home() {
  return (
    <>
      <PageData path="/" title="Priroda, baština i održivi turizam" />
      <section className="overflow-hidden bg-forest-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-forest-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700">
              Udruženje građana
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-forest-900 sm:text-4xl md:text-5xl">
              Staze Krajine – udruženje za prirodu, baštinu i održivi turizam
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-forest-700">
              S mještanima bilježimo rute, fotografije i priče iz Krajine. Poznajete stazu koju vrijedi sačuvati? Javite nam gdje se nalazi.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projekti"
                className="rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-[#ff8e29]"
              >
                Istraži projekte
              </Link>
              <Link
                href="/clanstvo?interes=staza"
                className="rounded-full border border-forest-300 px-6 py-3 text-sm font-semibold text-forest-800 transition-colors hover:border-[#ff8e29] hover:bg-[#ff8e29]/10 hover:text-[#ff8e29]"
              >
                Predložite stazu
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3" aria-label="Vodiči KrajinaTour.ba za okolinu Šipova">
            {guides.map((guide, i) => (
              <a key={guide.url} href={guide.url} aria-label={`${guide.title} – vodič na KrajinaTour.ba`}
                className={`group relative isolate overflow-hidden rounded-2xl bg-forest-900 shadow-sm focus-visible:outline-4 focus-visible:outline-orange-600 ${i === 0 ? "col-span-2 aspect-[2.3]" : "aspect-[1.5]"}`}>
                <Image src={guide.image} alt={guide.alt} fill priority={i === 0}
                  sizes={i === 0 ? "(min-width: 768px) 530px, 94vw" : "(min-width: 768px) 260px, 46vw"}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-sm font-semibold !text-white sm:text-base">
                  {guide.title}<span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Section title="Banjalučka transverzala">
        <p>Od Mejdana kroz Suturliju do Šibova, Banjalučka transverzala povezuje gradske četvrti s izletištima u okolini Banje Luke. U vodiču pratite redoslijed mjesta duž staze. Ako ste nedavno prošli ovom rutom, korisna nam je i mala dopuna: gdje se odvaja put, kako izgleda oznaka ili na kojem je mjestu prilaz promijenjen.</p>
        <a className="mt-4 inline-block font-semibold underline" href="https://krajinatour.ba/banjalucka-transverzala/">Pročitajte vodič na KrajinaTour.ba</a>
      </Section>
      <Section title="Krajina kroz naš kadar" tone="muted">
        <ConsentVideo videoId="jBTLKus-dYE" title="Krajina Tour Promo Video" />
        <div className="mt-4 flex flex-wrap gap-5 font-semibold underline">
          <a href="https://www.youtube.com/watch?v=jBTLKus-dYE">Pogledajte video na YouTubeu</a>
          <a href={channel}>Pratite Staze Krajine na YouTubeu</a>
        </div>
      </Section>
      <Section
        title="Tri stuba našeg djelovanja"
        description="Sve što radimo oslanja se na saradnju lokalnih zajednica, struke i digitalnih alata."
      >
        <div className="grid gap-6 sm:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm"
            >
              <span className="text-3xl" aria-hidden="true">
                {p.icon}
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

      <Section tone="muted">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
            Pridružite nam se u očuvanju i promociji Krajine
          </h2>
          <p className="max-w-2xl text-forest-700">
            Bilo da ste lokalna samouprava, turistička organizacija,
            ugostitelj, donator ili pojedinac koji želi volontirati — vaš
            doprinos nam znači.
          </p>
          <Link
            href="/clanstvo"
            className="rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-[#ff8e29]"
          >
            Prijavi interes
          </Link>
        </div>
      </Section>
    </>
  );
}
