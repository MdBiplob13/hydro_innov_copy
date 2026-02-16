/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";



const HomeVentilation = () => {
  // metadata section for Home Ventilation Solutions page
  const metadata = {
    title: "Home Ventilation Solutions | Fresh & Efficient HVAC | Hydroinnov",
    description:
      "Improve indoor air quality with Hydroinnov home ventilation solutions. Energy-efficient, reliable systems designed for healthier, comfortable residential living.",
    keywords:
      "home ventilation, residential ventilation systems, fresh air systems, energy-efficient home ventilation, indoor air quality, house ventilation, HVAC for homes, healthy home solutions, Hydroinnov ventilation",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/hvac/home-ventilation",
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
        "Wentylacja Domowa - Twój Klucz do Czystego Powietrza w Mieszkaniu z Hydro Innov",
      heroText:
        "Chcesz poprawić jakość powietrza w swoim domu? Wentylacja domowa to jeden z najważniejszych elementów zdrowego i komfortowego życia w każdym domu. Hydro Innov oferuje innowacyjne rozwiązania wentylacyjne, które nie tylko zapewniają świeże powietrze, ale także pomagają utrzymać odpowiednią temperaturę i wilgotność, co przyczynia się do zdrowia i dobrego samopoczucia. Nasze systemy wentylacyjne są zaprojektowane z myślą o oszczędności energii, łatwej obsłudze i cichym działaniu, co sprawia, że Twój dom staje się przyjaznym miejscem przez cały rok.",
      sections: {
        benefits: {
          title:
            "Wentylacja Domowa – Jakie Korzyści Daje Ci Nowoczesny System?",
          points: [
            {
              title: "Świeże Powietrze przez Cały Rok:",
              text: "Wentylacja domowa to gwarancja, że Twoje wnętrza będą zawsze wypełnione świeżym, czystym powietrzem. Dzięki naszym systemom pozbędziesz się nadmiaru wilgoci, kurzu czy spalin, które mogą negatywnie wpływać na zdrowie domowników.",
            },
            {
              title: "Zwiększenie Efektywności Energetycznej:",
              text: "Nasze nowoczesne systemy wentylacji są zaprojektowane z myślą o oszczędności energii. Wykorzystują technologię odzysku ciepła, co pozwala na zminimalizowanie strat ciepła i redukcję kosztów ogrzewania w zimie. Dzięki temu inwestycja w wentylację staje się bardziej opłacalna.",
            },
            {
              title: "Bezpieczeństwo i Komfort:",
              text: "Wentylacja w domu nie tylko poprawia jakość powietrza, ale również wpływa na komfort codziennego życia. Dzięki odpowiedniej wymianie powietrza, eliminuje się wilgoć i pleśń, co chroni zdrowie domowników i zapewnia komfortowe warunki do wypoczynku.",
            },
            {
              title: "Cisza i Spokój – Minimalny Hałas:",
              text: "Nasze systemy wentylacyjne są wyjątkowo ciche. Dzięki zaawansowanej technologii, wentylacja działa bez zakłócania spokoju Twojego domu. Żadne niepożądane dźwięki nie będą Ci przeszkadzać, a Ty możesz cieszyć się spokojnym otoczeniem.",
            },
            {
              title: "Łatwość Instalacji i Użytkowania:",
              text: "Wentylacja domowa od Hydro Innov to system, który jest łatwy w instalacji i prosty w obsłudze. Dzięki intuicyjnym panelem sterującym, możesz łatwo dostosować ustawienia wentylacji do swoich potrzeb, a jej konserwacja nie sprawia żadnych trudności.",
            },
          ],
        },
        tailoredSolutions: {
          title:
            "Wybierz Wentylację Domową, Która Dopasuje Się do Twojego Domu",
          text1:
            "Dopasowane Rozwiązania do Twoich Potrzeb: Każdy dom jest inny, dlatego Hydro Innov oferuje wentylację, która będzie idealnie pasować do Twojego wnętrza. Projektujemy systemy wentylacyjne, które uwzględniają specyficzne potrzeby Twojego mieszkania czy domu jednorodzinnego. Dzięki temu masz pewność, że Twój system wentylacji będzie działał optymalnie, zapewniając świeże powietrze w każdym pomieszczeniu.",
          text2:
            "Łatwe Zarządzanie i Zdalne Sterowanie: Nasze systemy wentylacji można łatwo kontrolować za pomocą aplikacji na telefonie lub zdalnie, co pozwala na pełną kontrolę nad temperaturą i wilgotnością w domu. Dzięki temu możesz dostosować system wentylacyjny do swoich codziennych potrzeb.",
        },
        whyHydro: {
          title:
            "Dlaczego Wentylacja Domowa od Hydro Innov to Strzał w Dziesiątkę?",
          points: [
            "Innowacyjne Technologie: Nasze systemy wentylacyjne wykorzystują zaawansowane technologie, które dbają o jakość powietrza i oszczędność energii. Dzięki zastosowaniu systemów odzysku ciepła, zużycie energii jest minimalizowane, a komfort – zmaksymalizowany.",
            "Ekologiczne Podejście: Hydro Innov stawia na ekologię. Nasze systemy wentylacyjne są projektowane z myślą o minimalnym wpływie na środowisko. Dzięki oszczędności energii, zmniejszasz swój ślad węglowy, co ma pozytywny wpływ na planetę.",
            "Prosty Montaż i Niskie Koszty Utrzymania: Instalacja wentylacji domowej od Hydro Innov jest szybka i łatwa. Co więcej, nasze systemy wymagają minimalnej konserwacji, co oznacza, że przez lata będziesz mógł cieszyć się wydajnością systemu bez dodatkowych kosztów.",
            "Ochrona Zdrowia Domowników: Wentylacja to inwestycja w zdrowie. Usuwając nadmiar wilgoci i zanieczyszczeń powietrza, chronić domowników przed chorobami i alergiami, co jest szczególnie ważne w przypadku dzieci czy osób starszych.",
          ],
        },
        contact: {
          title: "Jak Skontaktować Się z Hydro Innov?",
          text: "Jesteśmy gotowi odpowiedzieć na Twoje pytania i zaprojektować system wentylacji, który najlepiej będzie odpowiadał Twoim potrzebom. Skontaktuj się z nami, aby dowiedzieć się więcej!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        partner: {
          title: "Hydro Innov – Twój Partner w Wentylacji Domowej",
          text: "Nasza firma dostarcza kompleksowe rozwiązania wentylacyjne, które łączą nowoczesną technologię z troską o środowisko i komfort domowników. Jako lider w branży, jesteśmy gotowi zapewnić Ci wentylację, która spełni wszystkie Twoje wymagania. Inwestując w naszą wentylację domową, inwestujesz w zdrowie, oszczędności i komfort swojego domu.",
          finalText:
            "Skontaktuj się z nami, aby dowiedzieć się, jak nasze innowacyjne systemy wentylacyjne mogą poprawić jakość powietrza w Twoim domu!",
        },
      },
    },
    english: {
      title:
        "Home Ventilation - Your Key to Clean Air at Home with Hydro Innov",
      heroText:
        "Want to improve air quality in your home? Home ventilation is one of the most important elements of healthy and comfortable living in every home. Hydro Innov offers innovative ventilation solutions that not only provide fresh air but also help maintain proper temperature and humidity, contributing to health and well-being. Our ventilation systems are designed with energy savings, easy operation, and quiet operation in mind, making your home a friendly place all year round.",
      sections: {
        benefits: {
          title:
            "Home Ventilation – What Benefits Does a Modern System Give You?",
          points: [
            {
              title: "Fresh Air All Year Round:",
              text: "Home ventilation guarantees that your interiors will always be filled with fresh, clean air. Thanks to our systems, you'll get rid of excess moisture, dust, or exhaust fumes that can negatively affect the health of household members.",
            },
            {
              title: "Increased Energy Efficiency:",
              text: "Our modern ventilation systems are designed with energy savings in mind. They use heat recovery technology, which minimizes heat loss and reduces heating costs in winter. This makes the investment in ventilation more cost-effective.",
            },
            {
              title: "Safety and Comfort:",
              text: "Ventilation at home not only improves air quality but also affects the comfort of daily life. Thanks to proper air exchange, moisture and mold are eliminated, which protects the health of household members and provides comfortable conditions for rest.",
            },
            {
              title: "Silence and Peace – Minimal Noise:",
              text: "Our ventilation systems are exceptionally quiet. Thanks to advanced technology, ventilation operates without disturbing the peace of your home. No unwanted sounds will bother you, and you can enjoy a peaceful environment.",
            },
            {
              title: "Easy Installation and Use:",
              text: "Home ventilation from Hydro Innov is a system that is easy to install and simple to operate. Thanks to intuitive control panels, you can easily adjust ventilation settings to your needs, and its maintenance causes no difficulties.",
            },
          ],
        },
        tailoredSolutions: {
          title: "Choose Home Ventilation That Will Fit Your Home",
          text1:
            "Tailored Solutions to Your Needs: Every home is different, which is why Hydro Innov offers ventilation that will perfectly fit your interior. We design ventilation systems that consider the specific needs of your apartment or single-family home. This ensures that your ventilation system will operate optimally, providing fresh air in every room.",
          text2:
            "Easy Management and Remote Control: Our ventilation systems can be easily controlled via smartphone app or remotely, allowing full control over temperature and humidity at home. This allows you to adjust the ventilation system to your daily needs.",
        },
        whyHydro: {
          title: "Why is Home Ventilation from Hydro Innov a Bullseye?",
          points: [
            "Innovative Technologies: Our ventilation systems use advanced technologies that take care of air quality and energy savings. Thanks to the use of heat recovery systems, energy consumption is minimized, and comfort is maximized.",
            "Ecological Approach: Hydro Innov focuses on ecology. Our ventilation systems are designed with minimal environmental impact in mind. Thanks to energy savings, you reduce your carbon footprint, which has a positive impact on the planet.",
            "Simple Installation and Low Maintenance Costs: Installation of home ventilation from Hydro Innov is quick and easy. Moreover, our systems require minimal maintenance, meaning you can enjoy system efficiency for years without additional costs.",
            "Protection of Household Health: Ventilation is an investment in health. By removing excess moisture and air pollutants, you protect household members from diseases and allergies, which is particularly important for children or the elderly.",
          ],
        },
        contact: {
          title: "How to Contact Hydro Innov?",
          text: "We are ready to answer your questions and design a ventilation system that best suits your needs. Contact us to learn more!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        partner: {
          title: "Hydro Innov – Your Partner in Home Ventilation",
          text: "Our company provides comprehensive ventilation solutions that combine modern technology with care for the environment and comfort of household members. As a leader in the industry, we are ready to provide you with ventilation that meets all your requirements. By investing in our home ventilation, you invest in the health, savings, and comfort of your home.",
          finalText:
            "Contact us to find out how our innovative ventilation systems can improve the air quality in your home!",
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
      name: "Commercial Air Conditioning",
      polishName: "Klimatyzacja Komercyjna",
      link: "/hvac/commercial-air-conditioning",
    },
    {
      name: "Home Air Conditioning",
      polishName: "Klimatyzacja Domowa",
      link: "/hvac/home-air-conditioning",
    },
    {
      name: "Smart Home System",
      polishName: "System inteligentnego domu",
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
                {lang === "polish" ? "Wentylacja domowa" : "Home Ventilation"}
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
                    src="/images/home-ventilation.jpg"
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

              {/* Benefits Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {currentContent.sections.benefits.title}
                </h2>

                <ol className="list-decimal pl-6 space-y-6 text-gray-700 leading-relaxed">
                  {currentContent.sections.benefits.points.map(
                    (point, index) => (
                      <li key={index}>
                        <p className="font-semibold mb-1">{point.title}</p>
                        <p>{point.text}</p>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              {/* Tailored Solutions Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.tailoredSolutions.title}
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {currentContent.sections.tailoredSolutions.text1}
                </p>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.tailoredSolutions.text2}
                </p>
              </div>

              {/* Why Hydro Innov Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyHydro.title}
                </h2>

                <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                  {currentContent.sections.whyHydro.points.map(
                    (point, index) => (
                      <li key={index}>{point}</li>
                    ),
                  )}
                </ul>
              </div>

              {/* Contact Section */}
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

              {/* Partner Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.partner.title}
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {currentContent.sections.partner.text}
                </p>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.partner.finalText}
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

export default HomeVentilation;
