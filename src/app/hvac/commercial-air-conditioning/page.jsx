/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";


const CommercialAirConditioning = () => {
  // metadata section for Commercial Air Conditioning page
  const metadata = {
    title: "Commercial Air Conditioning | Hydroinnov HVAC Solutions",
    description:
      "Hydroinnov commercial air conditioning systems provide efficient cooling, energy savings, and reliable performance for offices, industrial, and commercial spaces.",
    keywords:
      "commercial air conditioning, industrial cooling systems, office air conditioning, energy-efficient cooling, HVAC cooling solutions, commercial HVAC, building cooling, Hydroinnov air conditioning, Poland cooling systems",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/hvac/commercial-air-conditioning",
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
        "Komercyjna Klimatyzacja – Nowoczesne Systemy Klimatyzacyjne dla Firm od Hydro Innov",
      heroText:
        "Chcesz zadbać o optymalny komfort w swojej firmie? Hydro Innov oferuje zaawansowane rozwiązania w zakresie klimatyzacji komercyjnej, które zapewniają wydajność i oszczędność energii, jednocześnie dbając o komfort Twoich pracowników oraz klientów. Nasze systemy klimatyzacyjne są projektowane z myślą o długotrwałej niezawodności, efektywności energetycznej i pełnej cichej pracy – idealne do każdego typu obiektów komercyjnych.",
      sections: {
        whyChoose: {
          title:
            "Dlaczego Klimatyzacja Komercyjna od Hydro Innov to Idealne Rozwiązanie dla Twojej Firmy?",
          points: [
            {
              title: "Innowacyjne Technologie Klimatyzacyjne:",
              text: "Hydroinnov wprowadza najnowsze technologie do branży klimatyzacyjnej, które zapewniają wyjątkową efektywność chłodzenia i ogrzewania. Nasze systemy klimatyzacyjne są oparte na nowoczesnych rozwiązaniach, które automatycznie dostosowują temperaturę do warunków panujących w pomieszczeniu, dbając o komfort przez cały rok.",
            },
            {
              title: "Zrównoważona Efektywność Energetyczna:",
              text: "Nasze systemy klimatyzacji komercyjnej to inwestycja w oszczędności na energii. Dzięki inteligentnym algorytmom zarządzania, nasze urządzenia zapewniają niskie zużycie energii, co skutkuje znaczną redukcją kosztów operacyjnych Twojej firmy. Pomagamy nie tylko poprawić komfort, ale również wprowadzić rozwiązania przyjazne dla środowiska.",
            },
            {
              title: "Dostosowanie do Wielkości i Funkcji Budynku:",
              text: "Niezależnie od tego, czy prowadzisz małe biuro, duży magazyn czy przestronny obiekt handlowy, nasze systemy klimatyzacji są dostosowane do Twoich potrzeb. Projektujemy systemy, które idealnie pasują do rozmiaru i specyfiki Twojego budynku, zapewniając optymalną wentylację oraz chłodzenie w każdym pomieszczeniu.",
            },
            {
              title: "Cisza i Komfort Pracy:",
              text: "Zdajemy sobie sprawę, jak ważny jest komfort akustyczny w przestrzeni biurowej czy komercyjnej. Dlatego nasze systemy klimatyzacyjne pracują niezwykle cicho, nie zakłócając codziennego rytmu pracy, co jest szczególnie istotne w przestrzeniach wymagających koncentracji i ciszy.",
            },
            {
              title: "Zdalne Zarządzanie i Monitoring:",
              text: "Oferujemy rozwiązania, które umożliwiają zdalne monitorowanie i zarządzanie temperaturą w Twoim obiekcie. Dzięki temu masz pełną kontrolę nad klimatem w budynku, co pozwala na optymalizację pracy systemu i obniżenie kosztów eksploatacyjnych. Nasze technologie pozwalają na łatwe dostosowanie ustawień, zapewniając wygodę i oszczędność.",
            },
          ],
        },
        company: {
          title: "Hydroinnov – Eksperci w Klimatyzacji Komercyjnej",
          text1:
            "W Hydro Innov wiemy, jak ważne jest, by każdy element infrastruktury Twojej firmy był zoptymalizowany pod kątem wydajności. Nasze systemy klimatyzacyjne to połączenie nowoczesnych rozwiązań, solidnej jakości i niezawodności. Naszym celem jest oferowanie takich rozwiązań, które nie tylko poprawią komfort, ale także przyczynią się do oszczędności i efektywności Twojego biznesu.",
          points: [
            "Profesjonalizm: Od doradztwa, przez projektowanie, aż po instalację i serwis, jesteśmy z Tobą na każdym etapie realizacji.",
            "Innowacyjność: Ciągle rozwijamy naszą ofertę, aby wprowadzać nowoczesne, skuteczne i ekologiczne rozwiązania.",
            "Dbałość o Detale: Każdy projekt traktujemy indywidualnie, dostosowując systemy klimatyzacyjne do specyfiki Twojego budynku.",
          ],
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov i Zadbaj o Klimat w Twojej Firmie",
          text: "Jesteśmy gotowi, by odpowiedzieć na Twoje pytania i zaprezentować rozwiązania klimatyzacyjne, które najlepiej odpowiadają Twoim potrzebom. Skontaktuj się z nami już teraz, aby dowiedzieć się więcej!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title:
            "Dlaczego Warto Zainwestować w Klimatyzację Komercyjną od Hydro Innov?",
          text: "Inwestycja w nasze systemy klimatyzacyjne to sposób na poprawę jakości powietrza, komfortu pracy i oszczędności energetycznych w Twojej firmie. Dzięki Hydro Innov masz pewność, że Twój system klimatyzacyjny będzie działał sprawnie, cicho i efektywnie, dostosowując temperaturę do aktualnych potrzeb. Z nami klimatyzacja staje się prostym, wygodnym i oszczędnym rozwiązaniem.",
          finalText:
            "Skontaktuj się z nami, aby znaleźć idealne rozwiązanie dla Twojego biznesu i cieszyć się komfortem przez cały rok!",
        },
      },
    },
    english: {
      title:
        "Commercial Air Conditioning – Modern Air Conditioning Systems for Businesses from Hydro Innov",
      heroText:
        "Want to ensure optimal comfort in your company? Hydro Innov offers advanced commercial air conditioning solutions that provide efficiency and energy savings, while taking care of the comfort of your employees and customers. Our air conditioning systems are designed with long-term reliability, energy efficiency, and quiet operation in mind – ideal for any type of commercial facility.",
      sections: {
        whyChoose: {
          title:
            "Why is Commercial Air Conditioning from Hydro Innov the Perfect Solution for Your Company?",
          points: [
            {
              title: "Innovative Air Conditioning Technologies:",
              text: "Hydroinnov introduces the latest technologies to the air conditioning industry, providing exceptional cooling and heating efficiency. Our air conditioning systems are based on modern solutions that automatically adjust the temperature to room conditions, ensuring comfort all year round.",
            },
            {
              title: "Sustainable Energy Efficiency:",
              text: "Our commercial air conditioning systems are an investment in energy savings. Thanks to intelligent management algorithms, our devices ensure low energy consumption, resulting in significant reduction of your company's operating costs. We help not only improve comfort but also implement environmentally friendly solutions.",
            },
            {
              title: "Adaptation to Building Size and Function:",
              text: "Whether you run a small office, large warehouse, or spacious commercial facility, our air conditioning systems are tailored to your needs. We design systems that perfectly fit the size and specifics of your building, ensuring optimal ventilation and cooling in every room.",
            },
            {
              title: "Silence and Work Comfort:",
              text: "We understand how important acoustic comfort is in office or commercial spaces. That's why our air conditioning systems operate extremely quietly, not disrupting the daily work rhythm, which is particularly important in spaces requiring concentration and silence.",
            },
            {
              title: "Remote Management and Monitoring:",
              text: "We offer solutions that enable remote monitoring and temperature management in your facility. This gives you full control over the building's climate, allowing optimization of system operation and reduction of operating costs. Our technologies allow easy adjustment of settings, providing convenience and savings.",
            },
          ],
        },
        company: {
          title: "Hydroinnov – Experts in Commercial Air Conditioning",
          text1:
            "At Hydro Innov, we know how important it is for every element of your company's infrastructure to be optimized for performance. Our air conditioning systems combine modern solutions, solid quality, and reliability. Our goal is to offer solutions that not only improve comfort but also contribute to savings and efficiency of your business.",
          points: [
            "Professionalism: From consultation, through design, to installation and service, we are with you at every stage of implementation.",
            "Innovation: We constantly develop our offer to introduce modern, effective, and ecological solutions.",
            "Attention to Detail: We treat every project individually, adapting air conditioning systems to the specifics of your building.",
          ],
        },
        contact: {
          title:
            "Contact Hydro Innov and Take Care of the Climate in Your Company",
          text: "We are ready to answer your questions and present air conditioning solutions that best suit your needs. Contact us now to learn more!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title: "Why Invest in Commercial Air Conditioning from Hydro Innov?",
          text: "Investing in our air conditioning systems is a way to improve air quality, work comfort, and energy savings in your company. With Hydro Innov, you can be sure that your air conditioning system will operate efficiently, quietly, and effectively, adjusting the temperature to current needs. With us, air conditioning becomes a simple, convenient, and economical solution.",
          finalText:
            "Contact us to find the perfect solution for your business and enjoy comfort all year round!",
        },
      },
    },
  };

  const sidebarLinks = [
    {
      name: "Commercial Ventilation",
      polishName: "Wentylacja Komercyjna",
      link: "/hvac/commercial-ventilation",
    },
    {
      name: "Home Ventilation",
      polishName: "Wentylacja Domowa",
      link: "/hvac/home-ventilation",
    },
    {
      name: "Home Air Conditioning",
      polishName: "Klimatyzacja Domowa",
      link: "/hvac/home-air-conditioning",
    },
    {
      name: "Smart Home System",
      polishName: "System Inteligentnego Domu",
      link: "/hvac/smart-home-system",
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
                <Link href="/hvac" className="hover:text-blue-600">
                  HVAC
                </Link>
              </li>
              <li className="mx-2">/</li>
              <li className="text-gray-900 font-medium">
                {lang === "polish"
                  ? "Klimatyzacja komercyjna"
                  : "Commercial Air Conditioning"}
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
                    src="/images/commercial-air-conditioning.jpg"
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

              {/* Why Choose Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {currentContent.sections.whyChoose.title}
                </h2>

                <ol className="list-decimal pl-6 space-y-6 text-gray-700 leading-relaxed">
                  {currentContent.sections.whyChoose.points.map(
                    (point, index) => (
                      <li key={index}>
                        <p className="font-semibold mb-1">{point.title}</p>
                        <p>{point.text}</p>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              {/* Company Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.company.title}
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {currentContent.sections.company.text1}
                </p>

                <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                  {currentContent.sections.company.points.map(
                    (point, index) => (
                      <li key={index}>{point}</li>
                    ),
                  )}
                </ul>
              </div>

              {/* Contact */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.contact.title}
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {currentContent.sections.contact.text}
                </p>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.contact.company}
                  <br />
                  {currentContent.sections.contact.address}
                  <br />
                  {currentContent.sections.contact.city}
                  <br />
                  Email: {currentContent.sections.contact.email}
                </p>
              </div>

              {/* Why Invest Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyInvest.title}
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {currentContent.sections.whyInvest.text}
                </p>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.whyInvest.finalText}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-8 bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">
                  {lang === "polish" ? "Powiązane Usługi" : "Related Services"}
                </h3>
                <ul className="space-y-3">
                  {sidebarLinks.map((item, i) => (
                    <li key={i}>
                      <Link
                        href={item.link}
                        className="flex items-center p-3 rounded hover:bg-white hover:shadow-sm transition-all duration-200 border border-transparent hover:border-gray-300"
                      >
                        <span className="flex-1 font-medium text-gray-700 hover:text-blue-600">
                          {lang === "polish" ? item.polishName : item.name}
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

              {/* Contact Info in Sidebar */}
              <div className="sticky top-[calc(8rem+300px)] mt-6 bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {lang === "polish" ? "Kontakt" : "Contact"}
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-700">
                      {currentContent.sections.contact.company}
                    </p>
                    <p className="text-gray-600 text-sm mt-1">
                      {currentContent.sections.contact.address}
                      <br />
                      {currentContent.sections.contact.city}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Email</p>
                    <a
                      href={`mailto:${currentContent.sections.contact.email}`}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      {currentContent.sections.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CommercialAirConditioning;
