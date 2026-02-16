/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const HexprotectSlim = () => {
  // metadata section for HexProtect Slim Compact System page
  const metadata = {
    title: "HexProtect Slim Compact System | Hydroinnov",
    description:
      "HexProtect Slim offers compact water protection with precision performance, ideal for space-limited installations requiring reliable system safety.",
    keywords:
      "HexProtect Slim, compact water protection, space-limited water system, precision water protection, compact water safety, reliable water system, small footprint water protection, residential water protection, Hydroinnov compact system, Poland water safety",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/water/hexprotect-slim",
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
        "Hexprotect Slim – Kompaktowy i Niskoprofilowy System Retencji Wody do Przestrzeni Miejskich",
      heroText:
        "Hexprotect Slim to nowoczesny kompaktowy system retencji wody, zaprojektowany specjalnie z myślą o zastosowaniach w gęstej zabudowie miejskiej oraz w miejscach o ograniczonej przestrzeni montażowej. Dzięki swojej niskoprofilowej konstrukcji system umożliwia skuteczną retencję i magazynowanie wody tam, gdzie tradycyjne rozwiązania retencyjne nie mogą zostać zastosowane.",
      sections: {
        compactSystems: {
          title: "Kompaktowe systemy retencji wody nowej generacji",
          content:
            "Hexprotect Slim to przykład innowacyjnego podejścia do projektowania kompaktowych systemów retencji wody, które łączą wysoką wydajność z minimalnym zapotrzebowaniem na przestrzeń. System umożliwia efektywne magazynowanie wody deszczowej, jednocześnie zachowując pełną funkcjonalność terenu nad instalacją.",
        },
        lowProfileSystems: {
          title: "Niskoprofilowe i modułowe systemy retencji",
          content:
            "Jedną z kluczowych cech Hexprotect Slim jest jego niskoprofilowa konstrukcja, która pozwala na instalację w miejscach o ograniczonej głębokości wykopu. System doskonale sprawdza się jako modułowy system retencji, umożliwiający łatwą rozbudowę oraz dostosowanie do zmieniających się potrzeb inwestycji.",
        },
        urbanRetention: {
          title: "Retencja wody w małych przestrzeniach miejskich",
          content:
            "Produkt stanowi odpowiedź na współczesne wyzwania urbanistyczne, takie jak ograniczona przestrzeń, intensywna zabudowa oraz rosnące wymagania dotyczące zarządzania wodą opadową w miastach.",
        },
      },
      keyFeatures: [
        "Dzięki modułowej budowie możliwe jest elastyczne dopasowanie systemu do indywidualnych warunków projektowych",
        "Rozwiązanie to jest szczególnie cenione w projektach miejskich, gdzie liczy się precyzja, elastyczność i optymalne wykorzystanie przestrzeni",
      ],
    },
    english: {
      title:
        "Hexprotect Slim – Compact and Low-Profile Water Retention System for Urban Spaces",
      heroText:
        "Hexprotect Slim is a modern compact water retention system, designed specifically for applications in dense urban development and places with limited installation space. Thanks to its low-profile construction, the system enables effective water retention and storage where traditional retention solutions cannot be used.",
      sections: {
        compactSystems: {
          title: "Next-generation compact water retention systems",
          content:
            "Hexprotect Slim is an example of an innovative approach to designing compact water retention systems that combine high efficiency with minimal space requirements. The system enables efficient rainwater storage while maintaining full functionality of the area above the installation.",
        },
        lowProfileSystems: {
          title: "Low-profile and modular retention systems",
          content:
            "One of the key features of Hexprotect Slim is its low-profile construction, which allows installation in places with limited excavation depth. The system works perfectly as a modular retention system, enabling easy expansion and adaptation to changing investment needs.",
        },
        urbanRetention: {
          title: "Water retention in small urban spaces",
          content:
            "The product is a response to contemporary urban challenges such as limited space, intensive development, and growing requirements for stormwater management in cities.",
        },
      },
      keyFeatures: [
        "Thanks to the modular construction, flexible adaptation of the system to individual project conditions is possible",
        "This solution is particularly valued in urban projects where precision, flexibility, and optimal space utilization are important",
      ],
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
      name: "Armor Ball",
      polishName: "Armor Ball",
      link: "/water/armor-ball",
    },
    {
      name: "Biofloat",
      polishName: "Biofloat",
      link: "/water/biofloat",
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
                {lang === "polish" ? "Hexprotect Slim" : "Hexprotect Slim"}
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
                    src="/images/water/hexprotect.webp"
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
                        ? "Specyficzne cechy"
                        : "Specific Features"}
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

export default HexprotectSlim;
