/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const Microinverter = () => {
  // metadata section for Hydroinnov Micro Inverter page
  const metadata = {
    title: "Hydroinnov Micro Inverter | Efficient Solar Conversion",
    description:
      "Boost your solar system efficiency with Hydroinnov Micro Inverter. High-performance, reliable energy conversion for residential and industrial solar setups.",
    keywords:
      "micro inverter, solar inverter, efficient energy conversion, solar power inverter, Hydroinnov inverter, residential solar inverter, industrial solar inverter, DC to AC conversion, solar system efficiency, Poland solar inverter",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/solarpanels/micro-inverter",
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
        "Mikroinwerter – Zaawansowane Mikroinwertery Fotowoltaiczne od Hydro Innov",
      heroText:
        "Chcesz zmaksymalizować wydajność swojego systemu energii słonecznej? Mikroinwerter to jeden z najważniejszych elementów nowoczesnych instalacji fotowoltaicznych. W Hydro Innov dostarczamy wysokowydajne mikroinwertery fotowoltaiczne zaprojektowane w celu poprawy produkcji energii, niezawodności systemu i długoterminowej wydajności.",
      sections: {
        whyChoose: {
          title: "Dlaczego warto wybrać mikroinwertery od Hydro Innov?",
          points: [
            {
              title: "Maksymalna wydajność systemu słonecznego",
              text: "Wysokiej jakości mikroinwerter zapewnia, że każdy panel słoneczny działa z maksymalną wydajnością. Dzięki mikroinwerterom zwiększającym efektywność, Twój system fotowoltaiczny generuje więcej energii w porównaniu z tradycyjnymi inwerterami stringowymi. Każdy panel działa niezależnie, co redukuje straty energii i poprawia ogólną produktywność systemu.",
            },
            {
              title: "Inteligentna technologia energetyczna",
              text: "Hydro Innov oferuje inteligentne mikroinwertery wyposażone w zaawansowane możliwości monitorowania. Możesz śledzić produkcję energii i wydajność systemu w czasie rzeczywistym, co daje Ci pełną kontrolę nad instalacją. Ta inteligentna technologia zapewnia optymalną pracę i szybkie wykrywanie ewentualnych problemów z wydajnością.",
            },
            {
              title: "Mikroinwerter do użytku domowego i komercyjnego",
              text: "Niezależnie od tego, czy potrzebujesz mikroinwertera do domu, czy większej instalacji komercyjnej, nasze rozwiązania są zaprojektowane tak, aby pasować do każdego projektu. Dostarczamy mikroinwertery do instalacji PV, które zapewniają stabilną i wydajną pracę niezależnie od wielkości czy złożoności systemu.",
            },
            {
              title: "Najlepsza jakość i niezawodność mikroinwertera",
              text: "Klienci często szukają najlepszego mikroinwertera dla swojego systemu fotowoltaicznego. Hydro Innov dostarcza wysokiej jakości inwertery słoneczne zbudowane zgodnie z rygorystycznymi standardami bezpieczeństwa i wydajności. Nasze urządzenia są trwałe, odporne na warunki atmosferyczne i zaprojektowane do długoterminowej niezawodności.",
            },
            {
              title: "Konkurencyjne ceny i długoterminowa wartość",
              text: "Rozważając cenę mikroinwertera, ważne jest spojrzenie na długoterminową efektywność i oszczędności. Nasze mikroinwertery oferują doskonałą wartość poprzez zwiększenie produkcji energii i redukcję przestojów systemu. To prowadzi do szybszego zwrotu z inwestycji i poprawy ogólnej rentowności systemu.",
            },
          ],
        },
        microinvertersInPhotovoltaics: {
          title:
            "Mikroinwertery w fotowoltaice – inteligentne rozwiązanie energetyczne",
          content:
            "Stosowanie mikroinwerterów w systemach fotowoltaicznych zapewnia większą elastyczność, lepsze bezpieczeństwo i lepsze monitorowanie wydajności. Każdy panel działa niezależnie, co sprawia, że system jest bardziej niezawodny i łatwiejszy w utrzymaniu. To nowoczesne podejście do konwersji energii słonecznej zapewnia stałą moc wyjściową i wydłużoną żywotność systemu. Hydro Innov pomaga Ci wybrać odpowiednie rozwiązanie inwertera słonecznego dla Twojej instalacji, zapewniając maksymalną wydajność i efektywność.",
        },
        company: {
          title: "Hydro Innov – Specjaliści w nowoczesnej technologii PV",
          text: "Hydro Innov sp. z o.o. jest zaufanym dostawcą zaawansowanych technologii słonecznych, oferującym niezawodne mikroinwertery fotowoltaiczne i kompleksowe rozwiązania energetyczne. Skupiamy się na dostarczaniu innowacyjnych, wysokowydajnych produktów dostosowanych do potrzeb nowoczesnych domów i firm. Nasz doświadczony zespół zapewnia eksperckie konsultacje, projektowanie systemów i profesjonalne wsparcie na każdym etapie Twojego projektu.",
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov – Zmodernizuj swój system słoneczny już dziś",
          text: "Chcesz poprawić wydajność swojej instalacji fotowoltaicznej? Skontaktuj się z nami już dziś, aby znaleźć idealny mikroinwerter do paneli słonecznych i zmaksymalizować produkcję energii słonecznej.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title: "Dlaczego warto zainwestować w mikroinwertery od Hydro Innov?",
          text: "Wybór Hydro Innov to inwestycja w zaawansowaną technologię słoneczną, która zapewnia wyższą wydajność, lepsze monitorowanie i długoterminową niezawodność. Nasze mikroinwertery fotowoltaiczne są zaprojektowane w celu optymalizacji wydajności i zapewnienia stabilnej produkcji energii przez wiele lat. Skontaktuj się z nami już dziś i przekonaj się, jak nasze inteligentne rozwiązania mikroinwerterowe mogą ulepszyć Twój system fotowoltaiczny i zmaksymalizować oszczędności energii.",
        },
      },
      keyFeatures: [
        "W przeciwieństwie do tradycyjnych systemów, mikroinwerter do paneli słonecznych pozwala każdemu panelowi działać niezależnie, zapewniając maksymalną produkcję energii nawet wtedy, gdy niektóre panele są zacienione lub działają z różną wydajnością",
        "Nasze rozwiązania są idealne zarówno dla domowych, jak i komercyjnych systemów fotowoltaicznych poszukujących wyższej efektywności i inteligentniejszego zarządzania energią",
      ],
    },
    english: {
      title:
        "Microinverter – Advanced Photovoltaic Microinverters by Hydro Innov",
      heroText:
        "Looking to maximise the efficiency of your solar energy system? A microinverter is one of the most important components of modern photovoltaic installations. At Hydro Innov, we provide high-performance photovoltaic microinverters designed to improve energy output, system reliability, and long-term performance.",
      sections: {
        whyChoose: {
          title: "Why Choose Microinverters from Hydro Innov?",
          points: [
            {
              title: "Maximum Solar System Performance",
              text: "A high-quality microinverter ensures that every solar panel performs at its best. With microinverters that increase efficiency, your photovoltaic system generates more energy compared to traditional string inverters. Each panel operates independently, reducing energy losses and improving overall system productivity.",
            },
            {
              title: "Smart and Intelligent Energy Technology",
              text: "Hydro Innov offers intelligent microinverters equipped with advanced monitoring capabilities. You can track energy production and system performance in real time, giving you full control over your installation. This smart technology ensures optimal operation and quick identification of any performance issues.",
            },
            {
              title: "Microinverter for Residential and Commercial Use",
              text: "Whether you need a microinverter for home or a larger commercial installation, our solutions are designed to fit every project. We provide microinverters for PV installations that deliver stable and efficient performance regardless of system size or complexity.",
            },
            {
              title: "Best Microinverter Quality and Reliability",
              text: "Customers often search for the best microinverter for their photovoltaic system. Hydro Innov supplies high-quality solar inverters built to meet strict safety and performance standards. Our devices are durable, weather-resistant, and engineered for long-term reliability.",
            },
            {
              title: "Competitive Pricing and Long-Term Value",
              text: "When considering microinverter price, it's important to look at long-term efficiency and savings. Our microinverters offer excellent value by increasing energy production and reducing system downtime. This leads to faster return on investment and improved overall system profitability.",
            },
          ],
        },
        microinvertersInPhotovoltaics: {
          title: "Microinverters in Photovoltaics – A Smarter Energy Solution",
          content:
            "Using microinverters in photovoltaic systems ensures greater flexibility, improved safety, and better performance monitoring. Each panel operates independently, making the system more reliable and easier to maintain. This modern approach to solar energy conversion provides consistent output and enhanced system longevity. Hydro Innov helps you select the right solar inverter solution for your installation, ensuring maximum performance and efficiency.",
        },
        company: {
          title: "Hydro Innov – Specialists in Modern PV Technology",
          text: "Hydro Innov sp. z o.o. is a trusted provider of advanced solar technologies, offering reliable photovoltaic microinverters and complete energy solutions. We focus on delivering innovative, high-performance products tailored to the needs of modern homes and businesses. Our experienced team provides expert consultation, system design, and professional support at every stage of your project.",
        },
        contact: {
          title: "Contact Hydro Innov – Upgrade Your Solar System Today",
          text: "Want to improve the efficiency of your photovoltaic installation? Contact us today to find the ideal microinverter for solar panels and maximise your solar energy production.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title: "Why Invest in Microinverters from Hydro Innov?",
          text: "Choosing Hydro Innov means investing in advanced solar technology that delivers higher efficiency, better monitoring, and long-term reliability. Our photovoltaic microinverters are designed to optimise performance and provide stable energy output for years to come. Contact us today and discover how our intelligent microinverter solutions can enhance your photovoltaic system and maximise your energy savings.",
        },
      },
      keyFeatures: [
        "Unlike traditional systems, a microinverter for solar panels allows each panel to operate independently, ensuring maximum energy production even when some panels are shaded or performing differently",
        "Our solutions are ideal for both residential and commercial photovoltaic systems seeking higher efficiency and smarter energy management",
      ],
    },
  };

  const sidebarLinks = [
    {
      name: "Solar Panels",
      polishName: "Panele Słoneczne",
      link: "/solarpanels/solar-panel",
    },
    {
      name: "Energy Storage",
      polishName: "Magazynowanie Energii",
      link: "/solarpanels/power-bank",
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
                <Link href="/solar" className="hover:text-blue-600">
                  {lang === "polish" ? "Energia Słoneczna" : "Solar Energy"}
                </Link>
              </li>
              <li className="mx-2">/</li>
              <li className="text-gray-900 font-medium">
                {lang === "polish" ? "Mikroinwerter" : "Microinverter"}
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
                    src="/images/solar/micro.png"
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

              {/* Why Choose Section */}
              {currentContent.sections.whyChoose && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {currentContent.sections.whyChoose.title}
                  </h2>
                  <div className="space-y-6">
                    {currentContent.sections.whyChoose.points.map(
                      (point, index) => (
                        <div key={index}>
                          <p className="font-semibold text-lg text-gray-800 mb-2">
                            {point.title}
                          </p>
                          <p className="text-gray-700 leading-relaxed">
                            {point.text}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}

              {/* Microinverters in Photovoltaics Section */}
              {currentContent.sections.microinvertersInPhotovoltaics && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {
                      currentContent.sections.microinvertersInPhotovoltaics
                        .title
                    }
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {
                      currentContent.sections.microinvertersInPhotovoltaics
                        .content
                    }
                  </p>
                </div>
              )}

              {/* Company Section */}
              {currentContent.sections.company && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentContent.sections.company.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {currentContent.sections.company.text}
                  </p>
                </div>
              )}

              {/* Contact Section */}
              {currentContent.sections.contact && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentContent.sections.contact.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {currentContent.sections.contact.text}
                  </p>
                  <div className="text-gray-700 leading-relaxed">
                    <p className="font-medium">
                      {currentContent.sections.contact.company}
                    </p>
                    <p>{currentContent.sections.contact.address}</p>
                    <p>{currentContent.sections.contact.city}</p>
                    <p>Email: {currentContent.sections.contact.email}</p>
                  </div>
                </div>
              )}

              {/* Why Invest Section */}
              {currentContent.sections.whyInvest && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentContent.sections.whyInvest.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {currentContent.sections.whyInvest.text}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-8 bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">
                  {lang === "polish"
                    ? "Pozostałe produkty solarne"
                    : "Other Solar Products"}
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

export default Microinverter;
