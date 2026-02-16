/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const HexprotectAQUA = () => {
  // metadata section for HexProtect Aqua Water Protection System page
  const metadata = {
    title: "HexProtect Aqua Water Protection System | Hydroinnov",
    description:
      "HexProtect Aqua is an advanced water protection system designed to enhance safety, prevent contamination, and ensure reliable performance in critical environments.",
    keywords:
      "HexProtect Aqua, water protection system, contamination prevention, water safety system, critical environment water protection, advanced water treatment, water security, industrial water protection, Hydroinnov water systems, Poland water safety",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/water/hexprotect-aqua",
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
        "Hexprotect AQUA – Zaawansowany System Retencji i Zarządzania Wodą Opadową",
      heroText:
        "Hexprotect AQUA to nowoczesny i wydajny system retencji wody, zaprojektowany z myślą o kompleksowym magazynowaniu wody deszczowej oraz inteligentnym zarządzaniu wodą opadową w przestrzeniach miejskich i inwestycyjnych. Produkt odpowiada na współczesne wyzwania związane z nadmiarem opadów, urbanizacją oraz potrzebą ochrony zasobów wodnych.",
      sections: {
        systemDescription: {
          title: "Nowoczesne rozwiązania retencji wody dla miast i inwestycji",
          content:
            "Hexprotect AQUA to przykład innowacyjnego podejścia do systemów zarządzania wodą opadową. Moduły systemu pozwalają na czasowe zatrzymywanie wody, jej stopniowe odprowadzanie lub ponowne wykorzystanie – np. do nawadniania terenów zielonych. System wspiera retencję wody na terenach zielonych, parkingach, placach publicznych oraz w strefach przemysłowych, przyczyniając się do poprawy lokalnego bilansu wodnego.",
        },
        undergroundRetention: {
          title: "Systemy retencji podziemnej – funkcjonalność bez kompromisów",
          content:
            "Jedną z kluczowych zalet Hexprotect AQUA jest możliwość instalacji jako system retencji podziemnej. Pozwala to na pełne zagospodarowanie przestrzeni nad systemem bez utraty jej funkcjonalności. Nad zbiornikiem mogą znajdować się drogi, parkingi lub tereny rekreacyjne.",
        },
        ecologicalManagement: {
          title: "Ekologiczne zarządzanie wodą",
          content:
            "Hexprotect AQUA wspiera ekologiczne zarządzanie wodą, redukując odpływ wód opadowych i ograniczając negatywny wpływ inwestycji na środowisko. To rozwiązanie zgodne z ideą zrównoważonego rozwoju oraz nowoczesnymi standardami urbanistycznymi. Jako producent systemów retencji wody, Hydro Innov dostarcza rozwiązania trwałe, wydajne i dopasowane do indywidualnych potrzeb inwestorów.",
        },
      },
      keyFeatures: [
        "System umożliwia skuteczną retencję wody w miastach, ograniczając ryzyko podtopień oraz przeciążenia kanalizacji deszczowej",
        "Dzięki modułowej konstrukcji Hexprotect AQUA doskonale sprawdza się zarówno w nowych inwestycjach, jak i w modernizacji istniejącej infrastruktury",
      ],
    },
    english: {
      title:
        "Hexprotect AQUA – Advanced Stormwater Retention and Management System",
      heroText:
        "Hexprotect AQUA is a modern and efficient water retention system designed for comprehensive rainwater storage and intelligent stormwater management in urban and investment spaces. The product addresses contemporary challenges related to excess rainfall, urbanization, and the need for water resource protection.",
      sections: {
        systemDescription: {
          title: "Modern water retention solutions for cities and investments",
          content:
            "Hexprotect AQUA is an example of an innovative approach to stormwater management systems. The system modules allow for temporary water retention, gradual drainage, or reuse - e.g., for irrigation of green areas. The system supports water retention in green areas, parking lots, public squares, and industrial zones, contributing to the improvement of local water balance.",
        },
        undergroundRetention: {
          title:
            "Underground retention systems – functionality without compromise",
          content:
            "One of the key advantages of Hexprotect AQUA is the possibility of installation as an underground retention system. This allows for full utilization of the space above the system without losing its functionality. Roads, parking lots, or recreational areas can be located above the tank.",
        },
        ecologicalManagement: {
          title: "Ecological water management",
          content:
            "Hexprotect AQUA supports ecological water management by reducing stormwater runoff and limiting the negative impact of investments on the environment. This solution is consistent with the concept of sustainable development and modern urban standards. As a manufacturer of water retention systems, Hydro Innov provides durable, efficient solutions tailored to individual investor needs.",
        },
      },
      keyFeatures: [
        "The system enables effective water retention in cities, reducing the risk of flooding and overload of stormwater drainage",
        "Thanks to its modular construction, Hexprotect AQUA works perfectly in both new investments and the modernization of existing infrastructure",
      ],
    },
  };

  const sidebarLinks = [
    {
      name: "Rhombo Hexoshield",
      polishName: "Rhombo Hexoshield",
      link: "/water/rhombo-hexoshield",
    },
    {
      name: "Armor Ball",
      polishName: "Armor Ball",
      link: "/water/armor-ball",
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
                {lang === "polish" ? "Hexprotect AQUA" : "Hexprotect AQUA"}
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
                    src="/images/water/hexprotect.png"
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
                      {lang === "polish" ? "Kluczowe cechy" : "Key Features"}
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

export default HexprotectAQUA;
