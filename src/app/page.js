export default function ScanToBimSite() {
  const services = [
    {
      title: "Renset og strukturert punktsky",
      text: "Vi mottar rå scan-data fra samarbeidspartnere og leverer registrerte, sammenslåtte og støyreduserte punktskyfiler strukturert per etasje, sone eller byggdel.",
      tags: ["E57 / RCP / LAS", "Registrert data", "Klar til bruk"],
    },
    {
      title: "Scan-to-BIM modellering",
      text: "Vi modellerer eksisterende bygg basert på punktsky og leverer BIM-modeller i Revit eller IFC, definert etter avtalt detaljeringsnivå og formål.",
      tags: ["Revit / IFC", "LOD 200–300", "Prosjekteringsklar modell"],
    },
    {
      title: "Prosjektstøtte fra start til leveranse",
      text: "Vi fungerer som bindeledd mellom scanning, databehandling og videre prosjektering. Kunden får én tydelig prosess og én ansvarlig kontaktflate.",
      tags: ["Koordinering", "Kvalitetskontroll", "Effektiv flyt"],
    },
  ];
  const audiences = [
    "Arkitektkontorer",
    "Rådgivende ingeniører",
    "Entreprenører",
    "Eiendomsforvaltere",
    "Industribedrifter",
  ];

  const useCases = [
    "Rehabilitering av bygg",
    "Ombygging og tilpasning",
    "Teknisk kartlegging",
    "Dokumentasjon av eksisterende bygg",
    "Beslutningsgrunnlag for prosjektering",
    "Bedre grunnlag for tilbud og utførelse",
  ];

  const process = [
    {
      step: "01",
      title: "Behov og omfang",
      text: "Du beskriver bygget, prosjektmålet og hva leveransen skal brukes til. Vi avklarer format, detaljeringsnivå og fremdrift.",
    },
    {
      step: "02",
      title: "Scanning via partner",
      text: "Vi koordinerer laserscanning gjennom relevante samarbeidspartnere basert på geografi, prosjektstørrelse og krav.",
    },
    {
      step: "03",
      title: "Rensing og registrering",
      text: "Rå punktskydata bearbeides, samkjøres og struktureres for å bli brukbar og effektiv i videre arbeid.",
    },
    {
      step: "04",
      title: "BIM-modellering",
      text: "Ved behov modellerer vi bygg, soner eller tekniske områder til en BIM-modell tilpasset planlegging, analyse eller prosjektering.",
    },
    {
      step: "05",
      title: "Leveranse",
      text: "Du mottar punktsky og/eller BIM-modell i avtalte formater, strukturert slik at teamet ditt kan jobbe videre uten ekstra rydding.",
    },
  ];

  const valueProps = [
    "Én strukturert leveranse fra rå scan-data til prosjekteringsgrunnlag",
    "Redusert tid brukt på datarensing, koordinering og manuell modellering",
    "Leveranser tilpasset reelt behov og avtalt LOD-nivå",
    "Skalerbar modell med scanning gjennom eksterne partnere",
  ];

  const software = [
    "Autodesk ReCap",
    "Leica Cyclone",
    "CloudCompare",
    "Revit",
    "Archicad",
    "IFC-baserte arbeidsflyter",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
         <img 
    src="/logo.png"
    className="absolute top-25 right-60 h-25"
  />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                Strukturert punktskydata og Scan-to-BIM for bygg og anlegg
              </div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Fra rå scan-data til modeller klare for prosjektering.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Vi foredler punktskydata og bygger BIM-modeller for eksisterende bygg. Vår rolle er å gjøre avansert scan-data presis, strukturert og praktisk anvendbar for arkitekter, rådgivere, entreprenører og eiendomsaktører.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#kontakt"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-medium text-slate-950 shadow-lg shadow-white/10 transition hover:-translate-y-0.5"
                >
                  Be om en vurdering
                </a>
                <a
                  href="#tjenester"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
                >
                  Se tjenester
                </a>
              </div>
              <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  ["Leveranseformat", "E57, RCP, LAS, Revit, IFC"],
                  ["Detaljeringsnivå", "LOD 200–300 i startfasen"],
                  ["Bruksområde", "Rehabilitering, ombygging, dokumentasjon"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</div>
                    <div className="mt-2 text-sm text-slate-200">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <div className="text-xs uppercase tracking-[0.2em] text-cyan-300">Steg 1</div>
                    <div className="mt-3 text-xl font-medium">Punktsky</div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      Rå scan-data samles, registreres og renses for støy.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <div className="text-xs uppercase tracking-[0.2em] text-cyan-300">Steg 2</div>
                    <div className="mt-3 text-xl font-medium">Struktur</div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      Data organiseres per etasje, sone eller leveransebehov.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 md:col-span-2">
                    <div className="text-xs uppercase tracking-[0.2em] text-cyan-300">Steg 3</div>
                    <div className="mt-3 text-xl font-medium">BIM-modell</div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      Eksisterende bygg modelleres i Revit eller IFC og leveres klart for videre prosjektering, analyse eller dokumentasjon. Nakne rådata blir til et faktisk arbeidsverktøy. Det er litt mindre science fiction og litt mer nyttig virkelighet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="tjenester">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Tjenester</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Leveranser som gjør scan-data anvendbar.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Nettsiden bør være tydelig på at dere ikke selger scanning som hovedprodukt, men foredling og modellering. Det er selve kjernen i posisjonen deres i verdikjeden, og det er der den kommersielle snerten ligger.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl shadow-black/10">
              <h3 className="text-2xl font-medium">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{service.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-xs text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Verdiforslag</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Vi gjør avansert scan-data enkelt å bruke.
            </h2>
            <div className="mt-8 grid gap-4">
              {valueProps.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Typiske kunder</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {audiences.map((item) => (
                <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">
                  {item}
                </span>
              ))}
            </div>

            <p className="mt-8 text-sm uppercase tracking-[0.25em] text-slate-400">Typiske bruksområder</p>
            <div className="mt-5 grid gap-3">
              {useCases.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="prosess">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Arbeidsprosess</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            En tydelig prosess fra behov til leveranse.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Dette er en seksjon nettsiden bør ha veldig synlig. Kunder kjøper sjelden bare data. De kjøper forutsigbarhet, rolleavklaring og mindre kaos. Kaos er dyrt.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          {process.map((item) => (
            <div key={item.step} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-medium text-cyan-300">{item.step}</div>
              <h3 className="mt-3 text-xl font-medium">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/80">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Programvare og metode</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Teknologi med praktisk formål.</h2>
              <p className="mt-4 text-slate-300 leading-8">
                Nettsiden bør kommunisere programvare og arbeidsmetode uten å drukne i verktøynavn. Poenget er ikke å imponere med knapper og menyer, men å vise at dere behersker kjeden fra rådata til beslutningsgrunnlag.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {software.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Videre utvikling</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">På vei mot mer automatisert databehandling.</h2>
              <p className="mt-4 text-slate-300 leading-8">
                En fremtidsseksjon gir selskapet tyngde. Her bør dere løfte frem hvordan AI-basert klassifisering, mer effektive arbeidsflyter og digitale tvillinger på sikt kan gi kundene raskere leveranser og dypere innsikt i eksisterende bygg.
              </p>
              <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-5 text-sm leading-7 text-slate-200">
                Strategisk retning: spesialisering innen Scan-to-BIM, sterkere nettverk i bygg- og eiendomsbransjen, gradvis automatisering og utvidelse mot digitale tvillinger og analyse.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Hvorfor denne nettsiden bør inneholde dette</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Forslag til innhold og struktur.</h2>
            <div className="mt-6 space-y-4 text-slate-300 leading-8">
              <p><span className="font-medium text-white">1. Tydelig hero-seksjon:</span> Må raskt forklare hva dere faktisk leverer og hvem det er for.</p>
              <p><span className="font-medium text-white">2. Tjenester:</span> Punktsky og Scan-to-BIM bør beskrives som egne leveranser med klare formater og avgrensninger.</p>
              <p><span className="font-medium text-white">3. Arbeidsprosess:</span> Skaper trygghet og viser hvordan dere samarbeider med scanningpartnere.</p>
              <p><span className="font-medium text-white">4. Bruksområder og målgrupper:</span> Hjelper kundene å kjenne seg igjen raskt.</p>
              <p><span className="font-medium text-white">5. Teknologi og fremtid:</span> Bygger troverdighet uten å bli brosjyrete og svulstig.</p>
              <p><span className="font-medium text-white">6. Kontakt / CTA:</span> Må invitere til pilotprosjekt, vurdering eller konkret forespørsel.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950 p-8" id="kontakt">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Kontakt</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">La oss vurdere prosjektet ditt.</h2>
            <p className="mt-4 text-slate-300 leading-8">
              Send en kort beskrivelse av bygget, omfanget og hva leveransen skal brukes til. Vi vurderer behov for scanning, databehandling og eventuell BIM-modellering, og foreslår riktig oppsett for prosjektet.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm text-slate-400">Typisk forespørsel</div>
                <div className="mt-2 text-base text-white">Eksisterende bygg som skal rehabiliteres</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm text-slate-400">Leveranse</div>
                <div className="mt-2 text-base text-white">Punktsky, BIM-modell eller begge deler</div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:kontakt@firma.no" className="rounded-2xl bg-white px-6 py-3 text-sm font-medium text-slate-950">
                kontakt@firma.no
              </a>
              <a href="tel:+4700000000" className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-white">
                +47 00 00 00 00
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
