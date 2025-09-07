export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "منصة حسني",
    "alternateName": "Husni Academy",
    "description": "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
    "url": "https://husniacademy.com",
    "logo": "https://husniacademy.com/13-02.png",
    "sameAs": [
      "https://husniacademy.com"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SA"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+966503617817",
      "availableLanguage": "Arabic"
    },
    "offers": {
      "@type": "Offer",
      "category": "Educational Services",
      "description": "دورات تعليمية متخصصة لتطوير مهارات الطلاب"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "الدورات التعليمية",
      "itemListElement": [
        {
          "@type": "Course",
          "name": "دورات تعليمية متنوعة",
          "description": "مجموعة واسعة من الدورات التعليمية المصممة لتطوير مهارات الطلاب"
        }
      ]
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
