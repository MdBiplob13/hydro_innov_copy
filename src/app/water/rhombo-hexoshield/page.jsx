/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const RhomboHexoshield = () => {
  // metadata section for Rhombo HexoShield Water Defense page
  const metadata = {
    title: "Rhombo HexoShield Water Defense | Hydroinnov",
    description:
      "Rhombo HexoShield delivers advanced water defense technology for infrastructure protection, durability, and long-term system performance.",
    keywords:
      "Rhombo HexoShield, water defense technology, infrastructure water protection, water system durability, long-term water performance, water infrastructure protection, advanced water defense, Hydroinnov water systems, water security Poland, industrial water protection",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/water/rhombo-hexoshield",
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
        "Rhombo Hexoshield – Profesjonalny System Ochrony i Wzmocnienia Infrastruktury Wodnej",
      heroText:
        "Rhombo Hexoshield to zaawansowane rozwiązanie inżynieryjne stworzone z myślą o skutecznej ochronie systemów retencji oraz infrastruktury wodnej. Produkt pełni kluczową rolę w zabezpieczaniu instalacji retencyjnych przed uszkodzeniami mechanicznymi, nadmiernymi obciążeniami oraz długoterminową degradacją konstrukcji.",
      sections: {
        protectionSystem: {
          title: "Skuteczne zabezpieczenie systemów retencji wody",
          content:
            "Rhombo Hexoshield działa jako moduł ochronny do systemów wodnych, chroniąc elementy retencyjne przed naciskiem gruntu, ruchem pojazdów oraz dynamicznymi obciążeniami występującymi w przestrzeniach zurbanizowanych. Produkt zapewnia stabilność systemów retencyjnych, ochronę przed deformacją zbiorników oraz wydłużenie żywotności całej infrastruktury wodnej.",
        },
        infrastructureProtection: {
          title: "Ochrona zbiorników retencyjnych i infrastruktury wodnej",
          content:
            "System został zaprojektowany specjalnie do zastosowań, gdzie występują wysokie obciążenia statyczne i dynamiczne, intensywna eksploatacja terenu oraz potrzeba długoterminowej ochrony konstrukcji. Rhombo Hexoshield skutecznie chroni zbiorniki retencyjne, kanały oraz inne elementy infrastruktury wodnej, minimalizując ryzyko awarii i kosztownych napraw.",
        },
        reinforcementSystem: {
          title: "Systemy wzmacniające konstrukcje wodne",
          content:
            "Dzięki swojej unikalnej geometrii oraz wytrzymałej konstrukcji, Rhombo Hexoshield pełni funkcję systemu wzmacniającego konstrukcje wodne. Produkt równomiernie rozkłada obciążenia, zwiększając odporność całego systemu na nacisk oraz czynniki zewnętrzne.",
        },
        professionalSolutions: {
          title: "Profesjonalne rozwiązania ochronne dla inwestycji",
          content:
            "Rhombo Hexoshield to profesjonalny system ochrony wody, zaprojektowany z myślą o wymagających projektach inżynieryjnych. Produkt doskonale wpisuje się w nowoczesne standardy budowlane i infrastrukturalne, oferując niezawodność oraz długotrwałą ochronę systemów wodnych.",
        },
      },
      keyFeatures: [
        "System został zaprojektowany z myślą o projektach, w których niezawodność, trwałość i bezpieczeństwo mają kluczowe znaczenie",
        "Dzięki temu Rhombo Hexoshield jest niezastąpionym elementem w projektach wymagających solidnego zabezpieczenia systemów retencji",
        "To rozwiązanie szczególnie polecane w inwestycjach drogowych i parkingowych, projektach infrastruktury miejskiej oraz obszarach o trudnych warunkach gruntowych",
        "Jest to idealne rozwiązanie dla inwestorów poszukujących rozwiązań ochronnych dla retencji wody, które łączą trwałość, bezpieczeństwo i wysoką jakość wykonania",
      ],
      benefits: {
        title: "Rhombo Hexoshield – bezpieczeństwo, trwałość, niezawodność",
        points: [
          "zwiększa trwałość systemów retencyjnych",
          "chroni infrastrukturę wodną przed uszkodzeniami",
          "zapewnia stabilność i bezpieczeństwo przez wiele lat użytkowania",
        ],
        conclusion:
          "To kluczowy element nowoczesnych systemów retencji wody, gdzie ochrona konstrukcji jest równie ważna jak sama funkcjonalność systemu.",
      },
    },
    english: {
      title:
        "Rhombo Hexoshield – Professional Protection and Reinforcement System for Water Infrastructure",
      heroText:
        "Rhombo Hexoshield is an advanced engineering solution designed for effective protection of retention systems and water infrastructure. The product plays a key role in securing retention installations against mechanical damage, excessive loads, and long-term structural degradation.",
      sections: {
        protectionSystem: {
          title: "Effective protection of water retention systems",
          content:
            "Rhombo Hexoshield acts as a protective module for water systems, protecting retention elements from ground pressure, vehicle movement, and dynamic loads occurring in urbanized spaces. The product ensures stability of retention systems, protection against tank deformation, and extension of the entire water infrastructure's lifespan.",
        },
        infrastructureProtection: {
          title: "Protection of retention tanks and water infrastructure",
          content:
            "The system is specifically designed for applications where high static and dynamic loads, intensive land use, and the need for long-term structural protection occur. Rhombo Hexoshield effectively protects retention tanks, channels, and other water infrastructure elements, minimizing the risk of failure and costly repairs.",
        },
        reinforcementSystem: {
          title: "Systems for reinforcing water structures",
          content:
            "Thanks to its unique geometry and durable construction, Rhombo Hexoshield serves as a system for reinforcing water structures. The product evenly distributes loads, increasing the entire system's resistance to pressure and external factors.",
        },
        professionalSolutions: {
          title: "Professional protective solutions for investments",
          content:
            "Rhombo Hexoshield is a professional water protection system designed for demanding engineering projects. The product perfectly fits modern construction and infrastructure standards, offering reliability and long-term protection of water systems.",
        },
      },
      keyFeatures: [
        "The system was designed for projects where reliability, durability, and safety are crucial",
        "Therefore, Rhombo Hexoshield is an indispensable element in projects requiring solid protection of retention systems",
        "This solution is particularly recommended for road and parking investments, urban infrastructure projects, and areas with difficult ground conditions",
        "This is an ideal solution for investors looking for protective solutions for water retention that combine durability, safety, and high quality of execution",
      ],
      benefits: {
        title: "Rhombo Hexoshield – safety, durability, reliability",
        points: [
          "increases the durability of retention systems",
          "protects water infrastructure from damage",
          "ensures stability and safety for many years of use",
        ],
        conclusion:
          "This is a key element of modern water retention systems, where structural protection is equally important as the system's functionality itself.",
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
                {lang === "polish" ? "Rhombo Hexoshield" : "Rhombo Hexoshield"}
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
                    src="/images/water/rhombo.png"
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
                        ? "Charakterystyka systemu"
                        : "System Characteristics"}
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

export default RhomboHexoshield;
