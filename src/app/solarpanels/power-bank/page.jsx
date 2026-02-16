/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const EnergyStorage = () => {
  // metadata section for Hydroinnov Solar Power Bank page
  const metadata = {
    title: "Hydroinnov Solar Power Bank | Portable Energy Solution",
    description:
      "Hydroinnov Solar Power Bank provides portable, reliable solar energy. Ideal for off-grid use, emergency backup, and sustainable power on the go.",
    keywords:
      "solar power bank, portable solar charger, off-grid power, emergency solar backup, sustainable portable energy, solar battery pack, Hydroinnov power bank, renewable energy storage, on-the-go solar charging, Poland solar accessories",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/solarpanels/power-bank",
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
        "Magazynowanie Energii – Zaawansowane Systemy Magazynowania Energii od Hydro Innov",
      heroText:
        "Wraz ze wzrostem kosztów energii elektrycznej i rosnącym zapotrzebowaniem na niezależność energetyczną, coraz więcej właścicieli domów i firm zwraca się ku systemom magazynowania energii. Hydro Innov dostarcza najnowocześniejsze rozwiązania w zakresie magazynowania energii, które pozwalają przechowywać nadwyżki energii z paneli słonecznych i korzystać z nich wtedy, gdy są najbardziej potrzebne.",
      sections: {
        whyChoose: {
          title: "Dlaczego warto wybrać magazynowanie energii od Hydro Innov?",
          points: [
            {
              title: "Efektywne wykorzystanie energii słonecznej",
              text: "Instalacje słoneczne produkują najwięcej energii w ciągu dnia, często przekraczając bieżące potrzeby zużycia. System magazynowania energii z paneli słonecznych pozwala przechowywać te nadwyżkowe kilowaty do późniejszego wykorzystania — wieczorem lub podczas szczytowego zapotrzebowania — zwiększając samodzielne zużycie i zmniejszając marnotrawstwo.",
            },
            {
              title: "Magazynowanie energii dla domów i firm",
              text: "Oferujemy rozwiązania zarówno do zastosowań domowych, jak i komercyjnych. Domowy system magazynowania energii zapewnia niezależność od sieci i nieprzerwane zasilanie podczas awarii. Dla firm nasze systemy magazynowania są zaprojektowane do obsługi większego zapotrzebowania na energię, zapewniając niezawodność i oszczędności.",
            },
            {
              title: "Power bank do fotowoltaiki – stabilność i oszczędności",
              text: "Nowoczesny power bank do fotowoltaiki stabilizuje zużycie energii i obniża rachunki za prąd. Nasze systemy efektywnie magazynują energię i pozwalają korzystać z niej wtedy, gdy jest najbardziej ekonomicznie, oferując namacalne oszczędności przy jednoczesnym maksymalizowaniu korzyści z instalacji słonecznej.",
            },
            {
              title: "Zaawansowane akumulatory do systemów słonecznych",
              text: "Każdy akumulator słoneczny od Hydro Innov jest zaprojektowany z myślą o wysokiej wydajności, trwałości i bezpieczeństwie. Nasze akumulatory do magazynowania energii zapewniają długą żywotność, stabilną pracę i niezawodne zasilanie awaryjne dla domu lub firmy.",
            },
            {
              title: "Systemy magazynowania energii off-grid i hybrydowe",
              text: "Oferujemy zarówno magazynowanie energii off-grid, jak i systemy hybrydowe, które pozwalają na pełną niezależność od sieci. Te rozwiązania są idealne dla każdego, kto chce zabezpieczyć swoje źródło energii, zmniejszyć zależność od sieci energetycznej i w pełni wykorzystać wytwarzaną energię słoneczną.",
            },
            {
              title: "Konkurencyjne ceny i szybki ROI",
              text: "Klienci często pytają o ceny systemów magazynowania energii. Hydro Innov oferuje skalowalne rozwiązania odpowiednie dla różnych budżetów i potrzeb. Inwestycja w system magazynowania energii szybko się zwraca poprzez redukcję kosztów energii elektrycznej i optymalizację wykorzystania energii słonecznej.",
            },
          ],
        },
        company: {
          title:
            "Hydro Innov – Eksperci w dziedzinie rozwiązań magazynowania energii",
          text: "Hydro Innov sp. z o.o. specjalizuje się w nowoczesnych systemach energetycznych, w tym magazynowaniu energii elektrycznej, instalacjach fotowoltaicznych i inteligentnych rozwiązaniach zarządzania energią. Dostarczamy technologie, które zwiększają efektywność, niezawodność i wygodę. Każdy system magazynowania energii jest projektowany na indywidualne zamówienie, aby sprostać konkretnym wymaganiom budynku, zapewniając maksymalną wydajność i długoterminową wartość.",
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov – Zainwestuj w magazynowanie energii już dziś",
          text: "Chcesz zwiększyć swoją niezależność energetyczną i zmaksymalizować wartość paneli słonecznych? Skontaktuj się z nami już dziś, aby znaleźć idealny system magazynowania energii dla Twojego domu lub firmy.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title:
            "Dlaczego warto zainwestować w magazynowanie energii od Hydro Innov?",
          text: "Wybierając Hydro Innov, zyskujesz dostęp do nowoczesnej, niezawodnej technologii i pełnego profesjonalnego wsparcia. Nasze systemy magazynowania energii zapewniają stabilność, oszczędności kosztów i długoterminowe bezpieczeństwo energetyczne. Dzięki naszym rozwiązaniom możesz w pełni wykorzystać potencjał swojego systemu fotowoltaicznego i cieszyć się niezależnością od wahań cen energii elektrycznej. Skontaktuj się z nami już dziś i przekonaj się, jak nowoczesny system magazynowania energii może zmienić sposób wykorzystania energii słonecznej!",
        },
      },
      keyFeatures: [
        "Nasze nowoczesne systemy magazynowania energii pomagają zoptymalizować zużycie energii, obniżyć koszty energii elektrycznej i zapewnić stabilne i niezawodne zasilanie dla domu lub firmy",
        "Inwestycja w power bank do fotowoltaiki to inteligentny krok w kierunku bezpieczeństwa energetycznego i zrównoważonego rozwoju",
      ],
    },
    english: {
      title: "Energy Storage – Advanced Energy Storage Systems by Hydro Innov",
      heroText:
        "With rising electricity costs and increasing demand for energy independence, more homeowners and businesses are turning to energy storage systems. Hydro Innov provides cutting-edge energy storage solutions that allow you to store excess energy from your solar panels and use it whenever you need it most.",
      sections: {
        whyChoose: {
          title: "Why Choose Energy Storage from Hydro Innov?",
          points: [
            {
              title: "Efficient Use of Solar Energy",
              text: "Solar installations produce the most energy during the day, often exceeding immediate consumption needs. A solar panel energy storage system lets you store these excess kilowatts for later use — in the evening or during peak demand — increasing self-consumption and reducing waste.",
            },
            {
              title: "Energy Storage for Homes and Businesses",
              text: "We provide solutions for both residential and commercial applications. A home energy storage system ensures independence from the grid and uninterrupted power during outages. For businesses, our storage systems are designed to handle higher energy demands, providing reliability and cost savings.",
            },
            {
              title: "Power Bank for Photovoltaics – Stability and Savings",
              text: "A modern power bank for photovoltaics stabilises energy consumption and reduces electricity bills. Our systems store energy efficiently and allow you to use it when it's most economical, offering tangible savings while maximising the benefits of your solar installation.",
            },
            {
              title: "Advanced Batteries for Solar Systems",
              text: "Each solar battery from Hydro Innov is engineered for high performance, durability, and safety. Our energy storage batteries ensure long life, stable operation, and reliable backup power for your home or business.",
            },
            {
              title: "Off-Grid and Hybrid Energy Storage Systems",
              text: "We provide both off-grid energy storage and hybrid systems that allow full independence from the grid. These solutions are ideal for anyone looking to secure their energy supply, reduce reliance on utility power, and fully utilise solar-generated electricity.",
            },
            {
              title: "Competitive Pricing and Fast ROI",
              text: "Customers often ask about energy storage system prices. Hydro Innov offers scalable solutions suitable for a range of budgets and needs. Investing in an energy storage system pays off quickly by reducing electricity costs and optimising solar energy use.",
            },
          ],
        },
        company: {
          title: "Hydro Innov – Experts in Energy Storage Solutions",
          text: "Hydro Innov sp. z o.o. specialises in modern energy systems, including electric energy storage, photovoltaic installations, and intelligent energy management solutions. We deliver technology that enhances efficiency, reliability, and convenience. Each energy storage system is custom-designed to meet the specific requirements of the building, ensuring maximum performance and long-term value.",
        },
        contact: {
          title: "Contact Hydro Innov – Invest in Energy Storage Today",
          text: "Want to increase your energy independence and maximise the value of your solar panels? Contact us today to find the ideal energy storage system for your home or business.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title: "Why Invest in Energy Storage from Hydro Innov?",
          text: "By choosing Hydro Innov, you gain access to modern, reliable technology and full professional support. Our energy storage systems provide stability, cost savings, and long-term energy security. With our solutions, you can fully harness the potential of your photovoltaic system and enjoy independence from fluctuating electricity prices. Contact us today and discover how a modern energy storage system can transform the way you use solar power!",
        },
      },
      keyFeatures: [
        "Our modern energy storage systems help you optimise energy use, reduce electricity costs, and ensure a stable and reliable power supply for your home or business",
        "Investing in a power bank for photovoltaics is a smart step toward energy security and sustainability",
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
      name: "Microinverter",
      polishName: "Mikroinwerter",
      link: "/solarpanels/micro-inverter",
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
                {lang === "polish" ? "Magazynowanie Energii" : "Energy Storage"}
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
                    src="/images/solar/battry.png"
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
                      {lang === "polish" ? "Główne korzyści" : "Main Benefits"}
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

export default EnergyStorage;
