/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const ArmorBall = () => {
  // metadata section for Armor Ball Impact Protection page
  const metadata = {
    title: "Armor Ball Impact Protection | Hydroinnov",
    description:
      "Armor Ball is a high-durability water impact protection system engineered to improve hydraulic stability, reduce damage risk, and enhance system longevity.",
    keywords:
      "Armor Ball, water impact protection, hydraulic stability, water system longevity, impact damage prevention, water infrastructure protection, high-durability water system, erosion control, Hydroinnov water protection, Poland water infrastructure",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/water/armor-ball",
  };

  const [lang, setLang] = useState("polish");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedLang = localStorage.getItem("lang");
    if (storedLang) setLang(storedLang);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem("lang", lang);
  }, [lang, mounted]);

  const content = {
    polish: {
      title:
        "Armor Ball – Innowacyjny Element do Nowoczesnych Systemów Retencji i Magazynowania Wody",
      heroText:
        "Armor Ball to zaawansowany komponent inżynieryjny przeznaczony do zastosowań w systemach wodnych oraz systemach retencji wody, gdzie kluczowe znaczenie mają wydajność, trwałość i kontrola parametrów hydraulicznych. Dzięki swojej kulistej formie produkt zapewnia optymalne rozłożenie obciążeń oraz stabilną pracę całego systemu.",
      sections: {
        retentionComponents: {
          title: "Zaawansowane komponenty systemów retencji wody",
          content:
            "Armor Ball pełni funkcję kluczowego elementu wspierającego magazynowanie wody oraz stabilizację pracy systemów retencyjnych. Jego konstrukcja umożliwia równomierne przenoszenie obciążeń, poprawę przepływu wody wewnątrz systemu oraz zwiększenie trwałości całej instalacji.",
        },
        flowControl: {
          title: "Kontrola przepływu wody i stabilność systemu",
          content:
            "Kulisty kształt Armor Ball umożliwia skuteczną kontrolę przepływu wody, minimalizując ryzyko zatorów, punktowych przeciążeń oraz nierównomiernej pracy systemu. Produkt wspiera stabilność hydrauliczną, co przekłada się na lepszą efektywność całej instalacji.",
        },
        modernTechnology: {
          title: "Nowoczesne technologie wodne w praktyce",
          content:
            "Armor Ball to przykład zastosowania nowoczesnych technologii wodnych w infrastrukturze retencyjnej. Produkt łączy innowacyjne podejście projektowe z wysoką odpornością mechaniczną, co czyni go rozwiązaniem idealnym dla zaawansowanych systemów wodnych.",
        },
        waterSolutions: {
          title: "Rozwiązania wodne dla infrastruktury i przemysłu",
          content:
            "Armor Ball znajduje zastosowanie w miejskich systemach retencji wody, projektach infrastrukturalnych, systemach wodnych dla przemysłu oraz inwestycjach wymagających wysokiej niezawodności i odporności.",
        },
      },
      keyFeatures: [
        "Armor Ball został zaprojektowany z myślą o nowoczesnej infrastrukturze wodnej, w której niezbędne są niezawodne elementy do systemów wodnych o wysokiej odporności i długiej żywotności",
        "Dzięki temu Armor Ball stanowi istotny element komponentów systemów retencji wody stosowanych w projektach infrastrukturalnych i przemysłowych",
        "Jest to szczególnie istotne w projektach, gdzie systemy wodne muszą pracować niezawodnie przez wiele lat, nawet w zmiennych warunkach eksploatacyjnych",
        "Dzięki swojej konstrukcji Armor Ball wspiera optymalizację pracy systemów retencji, poprawę wydajności magazynowania wody oraz zwiększenie bezpieczeństwa instalacji",
        "Jako część kompleksowych rozwiązań wodnych dla infrastruktury, produkt spełnia oczekiwania projektantów i inwestorów poszukujących trwałych i efektywnych rozwiązań",
      ],
      benefits: {
        title: "Armor Ball – trwałość i wydajność w jednym rozwiązaniu",
        points: [
          "zwiększa stabilność systemów wodnych",
          "poprawia kontrolę przepływu i magazynowania wody",
          "zapewnia długoterminową, bezawaryjną eksploatację",
        ],
        conclusion:
          "To niezawodne rozwiązanie dla nowoczesnych systemów retencji wody, gdzie innowacja i wydajność mają kluczowe znaczenie.",
      },
    },
    english: {
      title:
        "Armor Ball – Innovative Element for Modern Water Retention and Storage Systems",
      heroText:
        "Armor Ball is an advanced engineering component designed for applications in water systems and water retention systems, where efficiency, durability, and control of hydraulic parameters are crucial. Thanks to its spherical shape, the product ensures optimal load distribution and stable operation of the entire system.",
      sections: {
        retentionComponents: {
          title: "Advanced components of water retention systems",
          content:
            "Armor Ball serves as a key element supporting water storage and stabilization of retention systems' operation. Its construction enables even load distribution, improvement of water flow within the system, and increased durability of the entire installation.",
        },
        flowControl: {
          title: "Water flow control and system stability",
          content:
            "The spherical shape of Armor Ball enables effective water flow control, minimizing the risk of blockages, point overloads, and uneven system operation. The product supports hydraulic stability, which translates to better efficiency of the entire installation.",
        },
        modernTechnology: {
          title: "Modern water technologies in practice",
          content:
            "Armor Ball is an example of the application of modern water technologies in retention infrastructure. The product combines innovative design approach with high mechanical resistance, making it an ideal solution for advanced water systems.",
        },
        waterSolutions: {
          title: "Water solutions for infrastructure and industry",
          content:
            "Armor Ball finds application in urban water retention systems, infrastructure projects, industrial water systems, and investments requiring high reliability and resistance.",
        },
      },
      keyFeatures: [
        "Armor Ball was designed for modern water infrastructure, where reliable elements for water systems with high resistance and long lifespan are essential",
        "Therefore, Armor Ball constitutes an important element of water retention system components used in infrastructure and industrial projects",
        "This is particularly important in projects where water systems must operate reliably for many years, even in variable operating conditions",
        "Thanks to its construction, Armor Ball supports optimization of retention systems' operation, improvement of water storage efficiency, and increased installation safety",
        "As part of comprehensive water solutions for infrastructure, the product meets the expectations of designers and investors seeking durable and efficient solutions",
      ],
      benefits: {
        title: "Armor Ball – durability and efficiency in one solution",
        points: [
          "increases the stability of water systems",
          "improves control of water flow and storage",
          "ensures long-term, failure-free operation",
        ],
        conclusion:
          "This is a reliable solution for modern water retention systems, where innovation and efficiency are of key importance.",
      },
    },
  };

  const sidebarLinks = [
    {
      name: "Hexprotect AQUA",
      polishName: "Hexprotect AQUA",
      link: "/water/hexprotect-aqua",
    },
    {
      name: "Rhombo Hexoshield",
      polishName: "Rhombo Hexoshield",
      link: "/water/rhombo-hexoshield",
    },
    {
      name: "Biofloat",
      polishName: "Biofloat",
      link: "/water/biofloat",
    },
    {
      name: "Hexprotect Slim",
      polishName: "Hexprotect Slim",
      link: "/water/hexprotect-slim",
    },
  ];

  const currentContent = content[lang];
  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />

        {/* Open Graph */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content={metadata.url} />
        <meta property="og:image" content={metadata.ogImage} />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={metadata.ogImage} />

        {/* Canonical */}
        <link rel="canonical" href={metadata.url} />
      </Head>
      <div className="min-h-screen bg-white">
        <Header />

        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  {lang === "polish" ? "Strona główna" : "Home"}
                </Link>
              </li>
              <li className="mx-2">/</li>
              <li>
                <Link href="/water" className="hover:text-blue-600">
                  {lang === "polish" ? "Woda" : "Water"}
                </Link>
              </li>
              <li className="mx-2">/</li>
              <li className="text-gray-900 font-medium">
                {lang === "polish" ? "Armor Ball" : "Armor Ball"}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-2/3">
              {/* Hero Image */}
              <div className="mb-8">
                <div className="relative h-80 w-full rounded-lg overflow-hidden">
                  <Image
                    src="/images/water/armored-ball.webp"
                    alt={currentContent.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {currentContent.title}
              </h1>

              {/* Hero Text */}
              <p className="text-gray-700 leading-relaxed mb-10">
                {currentContent.heroText}
              </p>

              {/* Key Features */}
              {currentContent.keyFeatures &&
                currentContent.keyFeatures.length > 0 && (
                  <div className="mb-10">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      {lang === "polish"
                        ? "Specyfikacja techniczna"
                        : "Technical Specification"}
                    </h2>
                    <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                      {currentContent.keyFeatures.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Sections */}
              {Object.values(currentContent.sections).map((section, index) => (
                <div key={index} className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}

              {/* Benefits Section */}
              {currentContent.benefits && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentContent.benefits.title}
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed mb-4">
                    {currentContent.benefits.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                  <p className="text-gray-700 leading-relaxed">
                    {currentContent.benefits.conclusion}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-8 bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">
                  {lang === "polish" ? "Pozostałe produkty" : "Other Products"}
                </h3>
                <ul className="space-y-3">
                  {sidebarLinks.map((item, i) => (
                    <li key={i}>
                      <Link
                        href={item.link}
                        className="flex items-center p-3 rounded hover:bg-white hover:shadow-sm transition-all duration-200 border border-transparent hover:border-gray-300"
                      >
                        <span className="flex-1 font-medium text-gray-700 hover:text-blue-600">
                          {item.name}
                        </span>
                        <svg
                          className="w-4 h-4 text-gray-400 ml-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ArmorBall;
