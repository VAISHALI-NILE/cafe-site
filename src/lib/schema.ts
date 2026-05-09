import { businessData } from "@/data/businessData";

export const getLocalBusinessSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "name": businessData.name,
    "image": "https://oneoeightcafe.com/images/hero-bg.jpg",
    "@id": "https://oneoeightcafe.com",
    "url": "https://oneoeightcafe.com",
    "telephone": businessData.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Pingale Farms, S Main Rd",
      "addressLocality": "Koregaon Park",
      "addressRegion": "Pune",
      "postalCode": "411001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.5308432,
      "longitude": 73.9002418
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "21:30"
    },
    "sameAs": [
      businessData.socials.instagram,
      businessData.socials.facebook,
      businessData.socials.zomato
    ]
  };
};
