export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://husniacademy.com/#organization",
        name: "منصة حسني",
        alternateName: ["Husni Academy", "husni academy", "منصة حسني Academy"],
        description:
          "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
        url: "https://husniacademy.com",
        logo: {
          "@type": "ImageObject",
          url: "https://husniacademy.com/13-02.png",
        },
        sameAs: ["https://www.instagram.com/husniacademy/"],
        address: {
          "@type": "PostalAddress",
          addressCountry: "SA",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+966503617817",
          availableLanguage: "Arabic",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://husniacademy.com/#website",
        name: "منصة حسني",
        alternateName: "Husni Academy",
        url: "https://husniacademy.com",
        inLanguage: "ar",
        publisher: {
          "@id": "https://husniacademy.com/#organization",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
