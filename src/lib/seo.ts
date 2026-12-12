import { salon, behandelingen, galerij } from '../data/salon';

const DAGEN: Record<string, string> = {
  Maandag: 'Monday',
  Dinsdag: 'Tuesday',
  Woensdag: 'Wednesday',
  Donderdag: 'Thursday',
  Vrijdag: 'Friday',
  Zaterdag: 'Saturday',
  Zondag: 'Sunday',
};

export type Kruimel = { naam: string; pad: string };

/** Gegevens over de salon voor Google (schema.org, type NailSalon). */
export function salonJsonLd(site: URL, fotoUrls: string[]) {
  const basis = site.href.replace(/\/$/, '');
  const prijzen = behandelingen.flatMap((g) => g.items.map((i) => i.prijs));
  return {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    '@id': `${basis}/#salon`,
    name: salon.naam,
    description: salon.omschrijving,
    url: `${basis}/`,
    telephone: salon.telefoon.internationaal,
    email: salon.email,
    image: fotoUrls,
    logo: `${basis}/og.jpg`,
    priceRange: `€${Math.min(...prijzen)} - €${Math.max(...prijzen)}`,
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: salon.adres.straat,
      postalCode: salon.adres.postcode,
      addressLocality: salon.adres.plaats,
      addressRegion: salon.adres.provincie,
      addressCountry: salon.adres.land,
    },
    geo: { '@type': 'GeoCoordinates', latitude: salon.geo.lat, longitude: salon.geo.lon },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${salon.naam}, ${salon.adres.straat}, ${salon.adres.postcode} ${salon.adres.plaats}`,
    )}`,
    areaServed: { '@type': 'City', name: salon.adres.plaats },
    openingHoursSpecification: salon.openingstijden
      .filter((d) => d.open && d.dicht)
      .map((d) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${DAGEN[d.dag]}`,
        opens: d.open,
        closes: d.dicht,
      })),
    sameAs: [salon.instagram].filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Behandelingen',
      itemListElement: behandelingen.map((groep) => ({
        '@type': 'OfferCatalog',
        name: groep.naam,
        url: `${basis}/behandelingen/${groep.slug}/`,
        itemListElement: groep.items.map((item) => ({
          '@type': 'Offer',
          // Bij "vanaf" is dit de laagste prijs.
          ...(item.vanaf
            ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: item.prijs.toFixed(2), priceCurrency: 'EUR' } }
            : { price: item.prijs.toFixed(2), priceCurrency: 'EUR' }),
          url: `${basis}/behandelingen/${groep.slug}/`,
          itemOffered: {
            '@type': 'Service',
            name: item.naam,
            description: item.uitleg,
            serviceType: groep.naam,
            provider: { '@id': `${basis}/#salon` },
            areaServed: { '@type': 'City', name: salon.adres.plaats },
          },
        })),
      })),
    },
    potentialAction: {
      '@type': 'ReserveAction',
      name: 'Afspraak maken',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: salon.boekingspagina,
        inLanguage: 'nl',
        actionPlatform: [
          'https://schema.org/DesktopWebPlatform',
          'https://schema.org/MobileWebPlatform',
        ],
      },
      result: { '@type': 'Reservation', name: 'Afspraak bij ' + salon.naam },
    },
  };
}

export function kruimelJsonLd(site: URL, kruimels: Kruimel[]) {
  const basis = site.href.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ naam: 'Home', pad: '/' }, ...kruimels].map((k, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: k.naam,
      item: basis + k.pad,
    })),
  };
}

/** De bestandsnamen van de foto's die we aan Google doorgeven. */
export const jsonLdFotos = galerij.slice(0, 6).map((f) => f.bestand);
