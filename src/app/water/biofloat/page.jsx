/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const Biofloat = () => {
  // metadata section for BioFloat Biological Water Solution page
  const metadata = {
    title: "BioFloat Biological Water Solution | Hydroinnov",
    description:
      "BioFloat is an eco-friendly biological water treatment solution designed to enhance purification efficiency and support sustainable aquatic system performance.",
    keywords:
      "BioFloat, biological water treatment, eco-friendly water solution, biological water purification, sustainable aquatic systems, water treatment efficiency, green water technology, biological filtration, Hydroinnov water treatment, Poland sustainable water",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/water/biofloat",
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
        "Biofloat – Ekologiczny System Wodny dla Zrównoważonego Zarządzania Wodą",
      heroText:
        "Biofloat to nowoczesne rozwiązanie zaprojektowane z myślą o ekologicznym i zrównoważonym zarządzaniu wodą. Produkt opiera się na innowacyjnej koncepcji bio-based systemów wodnych, które łączą wysoką funkcjonalność techniczną z troską o środowisko naturalne.",
      sections: {
        ecologicalSystems: {
          title: "Ekologiczne systemy wodne nowej generacji",
          content:
            "Biofloat stanowi integralny element ekologicznych systemów wodnych, wspierając naturalne procesy związane z retencją i magazynowaniem wody. Zastosowanie technologii przyjaznych środowisku pozwala na ograniczenie negatywnego wpływu infrastruktury na ekosystemy wodne.",
        },
        bioSolutions: {
          title: "Rozwiązania bio dla wody – odpowiedzialna technologia",
          content:
            "Biofloat to przykład nowoczesnych rozwiązań bio dla wody, które łączą innowacyjność z odpowiedzialnością środowiskową. Dzięki zastosowaniu materiałów i koncepcji zgodnych z ideą bio-technologii, system spełnia wymagania projektów proekologicznych oraz nowoczesnych inwestycji miejskich.",
        },
        ecologicalRetention: {
          title: "Ekologiczne rozwiązania dla retencji wody",
          content:
            "Biofloat został zaprojektowany jako element wspierający ekologiczne rozwiązania dla retencji, zarówno w przestrzeniach miejskich, jak i na terenach zielonych. System pomaga w utrzymaniu naturalnego obiegu wody, ograniczając szybki odpływ wód opadowych oraz poprawiając lokalny bilans wodny.",
        },
        idealSolution: {
          title: "Idealne rozwiązanie dla projektów ekologicznych",
          content:
            "Biofloat znajduje zastosowanie w parkach i terenach zielonych, inwestycjach proekologicznych, nowoczesnych projektach miejskich oraz obiektach realizowanych zgodnie z zasadami zrównoważonego rozwoju.",
        },
      },
      keyFeatures: [
        "Biofloat doskonale odpowiada na rosnące potrzeby inwestycji realizowanych zgodnie z zasadami ekologii, ESG oraz zrównoważonego rozwoju, gdzie kluczowe znaczenie mają ekologiczne systemy retencji wody",
        "Produkt umożliwia efektywną retencję wody, stabilizację systemów wodnych oraz minimalizację ingerencji w środowisko naturalne",
        "Produkt wspiera zrównoważone zarządzanie wodą, ochronę zasobów naturalnych oraz realizację inwestycji zgodnych z polityką środowiskową",
        "Jest to szczególnie istotne w projektach, które koncentrują się na ochronie środowiska, wymagają zgodności z normami ekologicznymi oraz stawiają na długoterminową stabilność systemów wodnych",
        "Jako ekologiczny system retencji wody, Biofloat idealnie wpisuje się w projekty, gdzie technologia musi iść w parze z ochroną środowiska",
      ],
      benefits: {
        title: "Biofloat – technologia, ekologia i przyszłość",
        points: [
          "wspiera zrównoważone zarządzanie wodą",
          "minimalizuje wpływ infrastruktury na środowisko",
          "spełnia oczekiwania nowoczesnych, ekologicznych inwestycji",
        ],
        conclusion:
          "Biofloat to połączenie innowacyjnej technologii wodnej z realną troską o przyszłość środowiska naturalnego.",
      },
    },
    english: {
      title:
        "Biofloat – Ecological Water System for Sustainable Water Management",
      heroText:
        "Biofloat is a modern solution designed for ecological and sustainable water management. The product is based on an innovative concept of bio-based water systems that combine high technical functionality with care for the natural environment.",
      sections: {
        ecologicalSystems: {
          title: "Next-generation ecological water systems",
          content:
            "Biofloat constitutes an integral element of ecological water systems, supporting natural processes related to water retention and storage. The use of environmentally friendly technologies allows for limiting the negative impact of infrastructure on aquatic ecosystems.",
        },
        bioSolutions: {
          title: "Bio solutions for water – responsible technology",
          content:
            "Biofloat is an example of modern bio solutions for water that combine innovation with environmental responsibility. Thanks to the use of materials and concepts consistent with the idea of bio-technology, the system meets the requirements of pro-ecological projects and modern urban investments.",
        },
        ecologicalRetention: {
          title: "Ecological solutions for water retention",
          content:
            "Biofloat was designed as an element supporting ecological solutions for retention, both in urban spaces and green areas. The system helps maintain the natural water cycle, limiting rapid stormwater runoff and improving local water balance.",
        },
        idealSolution: {
          title: "Ideal solution for ecological projects",
          content:
            "Biofloat finds application in parks and green areas, pro-ecological investments, modern urban projects, and facilities implemented in accordance with sustainable development principles.",
        },
      },
      keyFeatures: [
        "Biofloat perfectly responds to the growing needs of investments implemented according to ecology, ESG, and sustainable development principles, where ecological water retention systems are crucial",
        "The product enables efficient water retention, stabilization of water systems, and minimization of interference with the natural environment",
        "The product supports sustainable water management, protection of natural resources, and implementation of investments consistent with environmental policy",
        "This is particularly important in projects that focus on environmental protection, require compliance with ecological standards, and prioritize long-term stability of water systems",
        "As an ecological water retention system, Biofloat perfectly fits into projects where technology must go hand in hand with environmental protection",
      ],
      benefits: {
        title: "Biofloat – technology, ecology, and future",
        points: [
          "supports sustainable water management",
          "minimizes the impact of infrastructure on the environment",
          "meets the expectations of modern, ecological investments",
        ],
        conclusion:
          "Biofloat is a combination of innovative water technology with real concern for the future of the natural environment.",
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
      name: "Armor Ball",
      polishName: "Armor Ball",
      link: "/water/armor-ball",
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
                {lang === "polish" ? "Biofloat" : "Biofloat"}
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
                    src="/images/water/bio.png"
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
                      {lang === "polish" ? "Główne zalety" : "Main Advantages"}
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

export default Biofloat;
