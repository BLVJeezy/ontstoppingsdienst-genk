import {
  ArrowRight,
  Phone,
  AlertTriangle,
  Clock,
  Star,
  ShieldCheck,
  MapPin,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewsSection from "@/components/ReviewsSection";
import MapSection from "@/components/MapSection";
import StickyCallBar from "@/components/StickyCallBar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import rioryVan from "@/assets/riory-van.webp";
import heroDesktop from "@/assets/hero-desktop.webp";
import fotoOntstopping from "@/assets/refs/ontstopping-afvoerput-1.webp";
import fotoCamera from "@/assets/service-camera-inspectie.webp";
import fotoSeptisch from "@/assets/refs/septisch-1.webp";
import fotoRegenput from "@/assets/refs/regenput-1.webp";

// ---------------------------------------------------------------------------
// Content — overgenomen uit de bestaande riory.be regio-data voor Genk
// (src/data/locations.ts, slug "genk") zodat dit exact aansluit bij wat
// Google al kent van riory.be/regio/genk.
// ---------------------------------------------------------------------------
const genk = {
  city: "Genk",
  postalCode: "3600",
  h1: "Ontstoppingsdienst Genk ➤ 24/7 Riool Verstopt? Wij Zijn er",
  introParagraphs: [
    "Riool verstopt in Genk? Snel en vakkundig opgelost door Riory.",
    "Een verstopte WC, een gootsteen die niet meer doorloopt of water dat omhoog komt in de douche? Niets is vervelender dan een rioolprobleem in huis. Riory is uw lokale ontstoppingsdienst in Genk. Met professionele hogedrukapparatuur en camerainspectie sporen we de oorzaak snel op en maken we uw leidingen weer volledig vrij.",
    "Of u nu woont in een karakteristieke woning in Winterslag, Waterschei of Zwartberg, of in een appartement in Termien, Sledderlo of Bokrijk: wij kennen de lokale leidingnetwerken en weten precies hoe we de meest hardnekkige verstoppingen moeten aanpakken.",
  ],
  serviceBullets: [
    { title: "WC en toilet ontstoppen", description: "Snelle hulp bij hardnekkige blokkades of doorgespoelde voorwerpen." },
    { title: "Keukenafvoer en gootsteen", description: "Veilig verwijderen van opgehoopt vet, zeepresten en etensresten." },
    { title: "Badkamer & douche", description: "Grondige reiniging van doucheputjes, baden en wastafelafvoeren." },
    { title: "Hoofdriolering & camera-inspectie", description: "Bij terugkerende problemen of stankoverlast bekijken we de binnenkant van uw leidingen om scheuren of verzakkingen op te sporen." },
  ],
  whyChooseUs: [
    "Snelle service: Onze monteurs zijn lokaal actief en meestal binnen 1 tot 2 uur ter plaatse.",
    "Duidelijke tarieven: Geen verborgen kosten achteraf. U weet vooraf precies waar u aan toe bent.",
    "24/7 Bereikbaar: Ook 's avonds en in het weekend staan we voor u klaar bij spoedgevallen.",
    "Zonder kap- of breekwerk: Met onze moderne apparatuur lossen we 95% van de verstoppingen direct op.",
  ],
  services: [
    {
      title: "Riool ontstoppen Genk — WC, gootsteen & afvoer",
      description: "Verstopte WC, gootsteen of douche in Genk? Onze ontstoppingsdienst Genk is 24/7 bereikbaar. Met professionele hogedrukapparatuur maken wij elke verstopping vrij — van toiletten en keukens in Winterslag tot hoofdrioleringen in Waterschei en Zwartberg.",
      image: fotoOntstopping,
    },
    {
      title: "Riool camera-inspectie in Genk",
      description: "Laat uw riool in Genk inspecteren met professionele camera-apparatuur. Wij lokaliseren breuken, wortelingroei en verstoppingen zonder breekwerk. Ideaal bij aankoop van een woning in Bokrijk, Sledderlo of de mijnwijken — of bij terugkerende rioolproblemen.",
      image: fotoCamera,
    },
    {
      title: "Septische put ledigen in Genk",
      description: "Septische put vol of beerput die overloopt in Genk? Wij zorgen voor een snelle en grondige ruiming met gespecialiseerde zuigwagens. Regelmatig ledigen voorkomt stankoverlast en rioolproblemen in heel Genk en omgeving.",
      image: fotoSeptisch,
    },
    {
      title: "Kelder leegpompen Genk",
      description: "Wateroverlast in uw kelder in Genk? Wij pompen snel leeg en sporen de oorzaak op. Ook voor het reinigen van regenputten en preventief onderhoud van uw rioleringssysteem in Genk en deelgemeenten.",
      image: fotoRegenput,
    },
  ],
  faq: [
    {
      question: "Hoe snel is Riory ter plaatse in Genk?",
      answer: "Bij noodgevallen zoals een verstopte afvoer of ondergelopen kelder zijn wij meestal binnen 1 à 2 uur in Genk aanwezig. Wij bedienen alle wijken: Winterslag, Waterschei, Zwartberg, Bokrijk, Gelieren, Sledderlo en Kolderbos. Onze ontstoppingsdienst Genk is 24/7 beschikbaar.",
    },
    {
      question: "Wat kost een ontstopping in Genk?",
      answer: "Riory werkt met vaste, transparante prijzen. U weet vooraf wat u betaalt — geen verrassingen op de factuur. De prijs hangt af van het type verstopping en de benodigde apparatuur. Bel +32 472 50 28 14 voor een snelle indicatie.",
    },
    {
      question: "Werkt Riory ook in alle wijken van Genk?",
      answer: "Ja. Wij bedienen heel Genk inclusief Winterslag, Waterschei, Zwartberg, Bokrijk, Gelieren, Sledderlo, Kolderbos en alle omliggende deelgemeenten. Ook As, Zutendaal en Maasmechelen vallen binnen ons werkgebied.",
    },
    {
      question: "Kan ik een camera-inspectie laten uitvoeren bij aankoop van een woning in Genk?",
      answer: "Zeker. Een riool camera-inspectie bij aankoop geeft u zekerheid over de staat van de riolering — zeker in oudere woningen in Winterslag of Waterschei. U ontvangt een rapport met beelden dat u kunt voorleggen aan de verkoper.",
    },
    {
      question: "Werkt Riory ook in Termien en Nieuw-Sledderlo?",
      answer: "Ja, Riory bedient elke wijk van Genk, ook Termien en Nieuw-Sledderlo. In Termien zien we vaak verouderde leidingen die hun levensduur naderen; in Nieuw-Sledderlo gaat het vaker om hoofdafvoeren die door meerdere wooneenheden gedeeld worden. Onze techniekers kennen het verschil en passen hun aanpak daarop aan.",
    },
  ],
  nearbyAreas: ["Hasselt", "As", "Zutendaal", "Lanaken", "Maasmechelen"],
};

const commonProblems = [
  "Verstopte WC die niet meer doorspoelt",
  "Trage of verstopte gootsteen en keukenafvoer",
  "Doucheputje verstopt door haren en zeepresten",
  "Rioollucht in huis, kelder of garage",
  "Volle septische put of beerput die overloopt",
  "Kelder onder water na hevige regenval",
  "Verstopte regenput of dakgoot",
  "Terugkerende verstoppingen door wortels of vetprop",
];

const APPOINTMENT_URL = "https://riory.be/afspraak";

function App() {
  return (
    <>
      <Navbar />
      <section className="pt-20 md:pt-24 pb-24 md:pb-20 bg-background min-h-screen">
        <div className="section-container px-4 md:px-8">
          {/* Hero */}
          <div className="relative rounded-xl overflow-hidden bg-charcoal p-6 md:p-12 mb-8 md:mb-12">
            <img
              src={heroDesktop}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-primary mb-3">
                <MapPin className="w-5 h-5" />
                <span className="font-heading font-semibold text-sm uppercase tracking-wider">
                  {genk.city}, Limburg
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-heading font-bold text-white uppercase leading-tight mb-4 md:mb-6">
                {genk.h1}
              </h1>

              <div className="flex flex-row items-center gap-2 sm:gap-3 mb-4">
                <Button variant="cta" size="default" className="rounded-full text-xs md:text-base px-4 md:px-6 h-9 md:h-11" asChild>
                  <a href={APPOINTMENT_URL}>Maak een afspraak</a>
                </Button>
                <a
                  href="tel:+32472502814"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 md:px-6 md:py-3 rounded-full bg-[hsl(var(--urgent))] text-[hsl(var(--urgent-foreground))] font-heading font-bold text-[11px] md:text-sm uppercase tracking-wider shadow-[0_0_20px_hsl(var(--urgent)/0.6)] hover:shadow-[0_0_30px_hsl(var(--urgent)/0.8)] transition-shadow"
                >
                  <Phone className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="hidden sm:inline">Bellen </span>0472 50 28 14
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 md:gap-x-4 gap-y-1 text-white/80 text-[11px] md:text-sm font-heading">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary" />
                  24/7 beschikbaar
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-yellow-400 fill-yellow-400" />
                  4.9 Google reviews
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary" />
                  Verzekerd &amp; gecertificeerd
                </span>
              </div>
            </div>
          </div>

          {/* Intro + why choose us + fotos */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16 grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="mb-6 space-y-4">
                <p className="text-lg md:text-xl font-heading font-bold text-foreground leading-snug">
                  {genk.introParagraphs[0]}
                </p>
                {genk.introParagraphs.slice(1).map((para, i) => (
                  <p key={i} className="text-base md:text-lg text-muted-foreground font-body leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <h2 className="text-lg md:text-xl font-heading font-bold text-foreground mb-4">
                Onze ontstoppingsdiensten in {genk.city}
              </h2>
              <ul className="space-y-2.5 mb-6">
                {genk.serviceBullets.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-foreground font-body">
                      <strong>{item.title}:</strong> {item.description}
                    </span>
                  </li>
                ))}
              </ul>

              <h2 className="text-lg md:text-xl font-heading font-bold text-foreground mb-4">
                Waarom Riory in {genk.city}?
              </h2>
              <ul className="space-y-2.5">
                {genk.whyChooseUs.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-foreground font-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { src: fotoOntstopping, alt: `Ontstoppingsdienst aan het werk in ${genk.city}` },
                { src: fotoCamera, alt: `Camera-inspectie riolering in ${genk.city}` },
                { src: fotoSeptisch, alt: `Septische put ledigen in ${genk.city}` },
                { src: fotoRegenput, alt: `Regenput reinigen en leegpompen in ${genk.city}` },
              ].map((img) => (
                <img
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-32 md:h-44 object-cover rounded-xl border border-border"
                />
              ))}
              <img
                src={rioryVan}
                alt={`Riory servicewagen onderweg naar een klant in ${genk.city}`}
                loading="lazy"
                className="col-span-2 w-full h-32 md:h-44 object-cover rounded-xl border border-border"
              />
            </div>
          </div>

          {/* Diensten */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6">
              Onze diensten in {genk.city}
            </h2>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {genk.services.map((svc) => (
                <div key={svc.title} className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                  <img src={svc.image} alt={`${svc.title}`} loading="lazy" className="w-full h-40 md:h-48 object-cover" />
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <h3 className="text-base md:text-lg font-heading font-bold text-foreground mb-2">{svc.title}</h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4 flex-1">{svc.description}</p>
                    <Button variant="outline" size="sm" className="rounded-full gap-2 self-start" asChild>
                      <a href={APPOINTMENT_URL}>
                        Meer weten <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6">
              Veelgestelde vragen — {genk.city}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {genk.faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Veelvoorkomende problemen */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Veelvoorkomende problemen die wij oplossen in {genk.city}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {commonProblems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-muted-foreground font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* In de buurt */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Ook actief in de buurt van {genk.city}
            </h2>
            <div className="flex flex-wrap gap-2">
              {genk.nearbyAreas.map((area) => (
                <a
                  key={area}
                  href="https://riory.be"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-card hover:bg-accent text-sm font-heading font-semibold text-foreground transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {area}
                </a>
              ))}
            </div>
          </div>

          {/* Werkgebied kaart */}
          <MapSection />

          {/* Reviews */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6 text-center">
              Wat klanten in Genk over ons zeggen
            </h2>
            <ReviewsSection />
          </div>

          {/* Slot-CTA */}
          <div className="max-w-3xl mx-auto mb-8 md:mb-10 text-center">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
              Direct een vakman nodig in Genk?
            </h2>
            <p className="text-base text-muted-foreground font-body mb-6">
              Bel ons meteen op of vraag online een afspraak aan.
            </p>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Button variant="cta" size="lg" className="rounded-full" asChild>
              <a href={APPOINTMENT_URL}>Maak een afspraak</a>
            </Button>
            <a
              href="tel:+32472502814"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(var(--urgent))] text-[hsl(var(--urgent-foreground))] font-heading font-bold text-sm uppercase tracking-wider shadow-[0_0_20px_hsl(var(--urgent)/0.6)] hover:shadow-[0_0_30px_hsl(var(--urgent)/0.8)] transition-shadow"
            >
              <AlertTriangle className="w-4 h-4" />
              Bellen: 0472 50 28 14
            </a>
          </div>
        </div>
      </section>
      <Footer />
      <StickyCallBar />
    </>
  );
}

export default App;
