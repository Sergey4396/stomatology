import { About } from "@/components/About";
import { BookingProvider } from "@/components/BookingProvider";
import { Calculator } from "@/components/Calculator";
import { Cases } from "@/components/Cases";
import { Contacts } from "@/components/Contacts";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileBar } from "@/components/MobileBar";
import { PriceList } from "@/components/PriceList";
import { Process } from "@/components/Process";
import { RevealObserver } from "@/components/RevealObserver";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { TrustRibbon } from "@/components/TrustRibbon";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.legalName,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hero.webp`,
  telephone: site.phone,
  email: site.email,
  priceRange: "₽₽",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Малая Дмитровка, 14, стр. 2",
    addressLocality: "Москва",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 55.7645,
    longitude: 37.6117,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
  medicalSpecialty: "Dentistry",
  sameAs: [site.telegram],
};

export default function HomePage() {
  return (
    <BookingProvider>
      <RevealObserver />
      <Header />

      <main>
        <Hero />
        <TrustRibbon />
        <Services />
        <About />
        <Calculator />
        <PriceList />
        <Process />
        <Cases />
        <Team />
        <Reviews />
        <Faq />
        <Contacts />
      </main>

      <Footer />
      <MobileBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </BookingProvider>
  );
}
