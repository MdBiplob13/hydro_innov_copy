/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const SolarPanels = () => {
  // metadata section for Hydroinnov Solar Panel page
  const metadata = {
    title: "Hydroinnov Solar Panel | High-Efficiency Energy Solution",
    description:
      "Hydroinnov Solar Panel delivers high-efficiency renewable energy for industrial and commercial applications. Sustainable, reliable, and cost-effective solution.",
    keywords:
      "Hydroinnov solar panel, high-efficiency solar panels, commercial solar panels, industrial solar energy, renewable energy solutions, photovoltaic panels, sustainable power, cost-effective solar, Poland solar panels",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/solarpanels/solar-panel",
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

  // Bilingual Content Structure
  const content = {
    polish: {
      title:
        "Fotowoltaika – Profesjonalne Instalacje Fotowoltaiczne dla Domów i Firm | Hydro Innov",
      heroText:
        "Hydro Innov oferuje nowoczesne rozwiązania fotowoltaiczne dla klientów indywidualnych oraz firm. Nasze instalacje fotowoltaiczne są projektowane z myślą o maksymalnej wydajności, trwałości i oszczędności. Dzięki wykorzystaniu energii słonecznej możesz znacząco obniżyć rachunki za prąd oraz zwiększyć niezależność energetyczną. Zapewniamy nowoczesne panele słoneczne, które dostarczają niezawodną energię, pomagając zmniejszyć koszty i wspierać zrównoważoną przyszłość.",
      sections: {
        whyChoose: {
          title: "Dlaczego warto wybrać panele słoneczne od Hydro Innov?",
          points: [
            {
              title: "Zaawansowana technologia i wysoka wydajność",
              text: "Nasze panele słoneczne są budowane przy użyciu najnowocześniejszych technologii, aby zapewnić maksymalną produkcję energii w każdych warunkach pogodowych. Oferujemy wysokowydajne panele słoneczne, które gwarantują stabilną pracę i długotrwałą niezawodność. Każdy system jest projektowany w celu optymalizacji konwersji światła słonecznego.",
            },
            {
              title: "Konkurencyjne ceny i szybki zwrot z inwestycji",
              text: "Wiele osób przed podjęciem decyzji sprawdza ceny paneli słonecznych. W Hydro Innov oferujemy konkurencyjne cenowo rozwiązania dostosowane do Twoich wymagań energetycznych i budżetu. Inwestycja w system paneli słonecznych pozwala znacząco obniżyć koszty energii elektrycznej i osiągnąć szybszy zwrot z inwestycji.",
            },
            {
              title: "Panele słoneczne dla domów i firm",
              text: "Oferujemy panele słoneczne dla domów oraz panele słoneczne dla firm, dostarczając systemy dopasowane do każdego typu nieruchomości. Niezależnie od tego, czy prowadzisz małe biuro, duży obiekt komercyjny, czy chcesz zasilać swój dom czystą energią, nasze rozwiązania są projektowane tak, aby spełniać Twoje dokładne potrzeby energetyczne.",
            },
            {
              title: "Profesjonalny montaż fotowoltaiki",
              text: "Nasz zespół oferuje kompleksowe usługi montażu paneli słonecznych — od konsultacji i projektowania systemu po instalację i uruchomienie. Dbamy o to, aby każda instalacja fotowoltaiczna była przeprowadzona profesjonalnie i efektywnie, gwarantując długoterminową wydajność i bezpieczeństwo.",
            },
            {
              title: "Ekologiczna i zrównoważona energia",
              text: "Przejście na ekologiczną energię słoneczną to nie tylko decyzja ekonomiczna, ale także środowiskowa. Energia słoneczna redukuje emisję dwutlenku węgla i wspiera zrównoważony rozwój. Hydro Innov pomaga Ci przejść na czystą energię, jednocześnie obniżając ogólne koszty energii.",
            },
          ],
        },
        company: {
          title:
            "Hydro Innov – Eksperci w dziedzinie rozwiązań fotowoltaicznych",
          text: "Hydro Innov sp. z o.o. jest zaufanym dostawcą nowoczesnych rozwiązań energetycznych, specjalizującym się w zaawansowanych systemach fotowoltaicznych dla klientów indywidualnych i komercyjnych. Skupiamy się na dostarczaniu wysokiej jakości technologii słonecznej w połączeniu z eksperckim montażem i profesjonalnym wsparciem. Każdy projektowany przez nas system fotowoltaiczny jest dostosowywany indywidualnie, co zapewnia optymalną wydajność, efektywność i trwałość. Naszą misją jest dostarczanie niezawodnych rozwiązań słonecznych, które przynoszą realne oszczędności i długoterminową wartość.",
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov – Zainwestuj w energię słoneczną już dziś",
          text: "Zainteresowany montażem nowoczesnych paneli słonecznych lub modernizacją obecnego systemu energetycznego? Skontaktuj się z naszym zespołem, aby dowiedzieć się więcej o najlepszych rozwiązaniach słonecznych dla Twojego domu lub firmy.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title:
            "Dlaczego warto zainwestować w system fotowoltaiczny od Hydro Innov?",
          text: "Wybór Hydro Innov to inwestycja w jakość, niezawodność i efektywność energetyczną. Nasze systemy paneli słonecznych są zaprojektowane tak, aby zapewnić stabilną produkcję energii, niższe koszty operacyjne i długoterminową niezależność energetyczną. Wspieramy Cię na każdym etapie — od konsultacji, przez instalację, po bieżący serwis. Skontaktuj się z nami już dziś i przekonaj się, jak nasze wysokowydajne panele słoneczne mogą zmienić sposób zasilania Twojego domu lub firmy, pomagając oszczędzać pieniądze i chronić środowisko.",
        },
      },
    },
    english: {
      title: "Solar Panels – Modern Photovoltaic Systems by Hydro Innov",
      heroText:
        "Rising energy costs and growing environmental awareness have made solar panels one of the most popular energy solutions for homes and businesses. At Hydro Innov, we provide advanced photovoltaic systems designed to deliver high performance, long-term savings, and energy independence. Our modern solar panels offer reliable power generation, helping you reduce electricity bills while supporting a more sustainable future. With a professionally designed photovoltaic system, you can generate your own eco-friendly solar energy and take full control of your energy consumption. Hydro Innov delivers efficient, durable, and cost-effective solar solutions tailored to your needs.",
      sections: {
        whyChoose: {
          title: "Why Choose Solar Panels from Hydro Innov?",
          points: [
            {
              title: "Advanced Technology and High Efficiency",
              text: "Our solar panels are built using cutting-edge technology to ensure maximum energy production in all weather conditions. We offer high-efficiency solar panels that provide consistent performance and long-term reliability. Each system is designed to optimise sunlight conversion, ensuring you get the most out of your investment.",
            },
            {
              title: "Competitive Pricing and Fast Return on Investment",
              text: "Many customers search for solar panels price before making a decision. At Hydro Innov, we offer competitively priced solutions tailored to your energy requirements and budget. Investing in a solar panel system allows you to significantly reduce electricity costs and achieve a faster return on investment.",
            },
            {
              title: "Solar Panels for Homes and Businesses",
              text: "We provide solar panels for homes as well as solar panels for businesses, delivering customised systems for every type of property. Whether you run a small office, large commercial facility, or want to power your home with clean energy, our solutions are designed to match your exact energy needs.",
            },
            {
              title: "Professional Photovoltaic Installation",
              text: "Our team offers complete solar panel installation services — from consultation and system design to installation and activation. We ensure that every photovoltaic installation is carried out professionally and efficiently, guaranteeing long-term performance and safety.",
            },
            {
              title: "Eco-Friendly and Sustainable Energy",
              text: "Switching to eco-friendly solar energy is not just an economic decision but also an environmental one. Solar power reduces carbon emissions and supports sustainable development. Hydro Innov helps you transition to clean energy while lowering your overall energy costs.",
            },
          ],
        },
        company: {
          title: "Hydro Innov – Experts in Photovoltaic Solutions",
          text: "Hydro Innov sp. z o.o. is a trusted provider of modern energy solutions, specialising in advanced photovoltaic systems for residential and commercial clients. We focus on delivering high-quality solar technology combined with expert installation and professional support. Each photovoltaic system we design is tailored individually, ensuring optimal performance, efficiency, and durability. Our mission is to provide reliable solar solutions that deliver real savings and long-term value.",
        },
        contact: {
          title: "Contact Hydro Innov – Invest in Solar Energy Today",
          text: "Interested in installing modern solar panels or upgrading your current energy system? Contact our team to learn more about the best solar solutions for your home or business.",
          company: "Hydro Innov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyInvest: {
          title: "Why Invest in a Photovoltaic System from Hydro Innov?",
          text: "Choosing Hydro Innov means investing in quality, reliability, and energy efficiency. Our solar panel systems are designed to provide stable energy production, lower operational costs, and long-term energy independence. We support you at every stage — from consultation to installation and ongoing service. Contact us today and discover how our high-performance solar panels can transform the way you power your home or business while helping you save money and protect the environment.",
        },
      },
    },
  };

  // Sidebar links to other solar pages
  const sidebarLinks = [
    {
      name: "Microinverter",
      polishName: "Mikroinwerter",
      link: "/solarpanels/micro-inverter",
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
          {/* Breadcrumb Navigation */}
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
                {lang === "polish" ? "Panele Słoneczne" : "Solar Panels"}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content Area */}
            <div className="lg:w-2/3">
              {/* Hero Image */}
              <div className="mb-8">
                <div className="relative h-80 w-full rounded-lg overflow-hidden">
                  <Image
                    src="/images/solar/solar-panel.jpg" // Remember to add this image
                    alt={currentContent.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Main Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {currentContent.title}
              </h1>

              {/* Hero Description */}
              <p className="text-gray-700 leading-relaxed mb-10">
                {currentContent.heroText}
              </p>

              {/* Why Choose Section */}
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

              {/* Company Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.company.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.company.text}
                </p>
              </div>

              {/* Contact Section */}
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

              {/* Why Invest Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyInvest.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.whyInvest.text}
                </p>
              </div>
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

export default SolarPanels;
