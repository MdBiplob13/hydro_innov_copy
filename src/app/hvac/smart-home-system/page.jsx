/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";

const SmartHomeSystem = () => {
  // metadata section
  const metadata = {
    title: "Smart Home HVAC System | Hydroinnov Intelligent Solutions",
    description:
      "Hydroinnov smart home HVAC systems provide intelligent climate control, energy savings, and comfort. Automate your home for efficient and convenient living.",
    keywords:
      "smart home HVAC, intelligent climate control, home automation, energy savings, hydroinnov, poland",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/hvac/smart-home-system",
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
      title: "System Inteligentnego Domu – Zoptymalizuj Swój Dom z Hydro Innov",
      heroText:
        "Chcesz, aby Twój dom był bardziej wygodny, oszczędny i bezpieczny? Hydro Innov oferuje kompleksowe rozwiązania w zakresie systemów inteligentnego domu, które umożliwiają pełną kontrolę nad każdym aspektem Twojego wnętrza. Nasze technologie łączą komfort, bezpieczeństwo i efektywność energetyczną, pozwalając Ci zarządzać domem z dowolnego miejsca, zapewniając najwyższą jakość życia. Dzięki innowacyjnym systemom, Twój dom stanie się bardziej inteligentny, funkcjonalny i przyjazny dla środowiska.",
      sections: {
        whatIs: {
          title:
            "Czym Jest System Inteligentnego Domu i Jakie Przynosi Korzyści?",
          points: [
            {
              title: "Zarządzaj Domem Zdalnie – Komfort W Zasięgu Ręki",
              text: "Dzięki systemowi inteligentnego domu od Hydro Innov, możesz kontrolować wszystkie urządzenia w swoim domu z jednego miejsca, nawet gdy jesteś poza nim. Sterowanie oświetleniem, ogrzewaniem, klimatyzacją czy systemem bezpieczeństwa nigdy nie było prostsze.",
            },
            {
              title: "Oszczędność Energii – Zadbaj o Środowisko i Finanse",
              text: "Inteligentne systemy pozwalają na optymalizację zużycia energii w Twoim domu. Dzięki automatycznemu dostosowywaniu parametrów, takich jak temperatura czy oświetlenie, systemy inteligentnego domu pozwalają zaoszczędzić na kosztach energii, co ma pozytywny wpływ na Twoje rachunki i środowisko.",
            },
            {
              title: "Bezpieczeństwo i Monitorowanie – Spokój Ducha",
              text: "System inteligentnego domu to także zaawansowane rozwiązania bezpieczeństwa. Dzięki kamerom, czujnikom ruchu, alarmom i systemom monitorowania, masz pełną kontrolę nad bezpieczeństwem swojego domu, niezależnie od tego, gdzie się znajdujesz.",
            },
            {
              title:
                "Dostosowanie do Twojego Stylu Życia – Personalizacja Każdego Pomieszczenia",
              text: "Nasze systemy umożliwiają personalizację ustawień w każdym pomieszczeniu. Od zaprogramowanych harmonogramów oświetlenia po indywidualnie dostosowane ustawienia temperatury – Twój dom będzie reagować na Twoje potrzeby w najbardziej komfortowy sposób.",
            },
            {
              title:
                "Łatwa Instalacja i Użytkowanie – Proste Rozwiązania dla Każdego",
              text: "System inteligentnego domu Hydro Innov jest zaprojektowany tak, aby jego instalacja i codzienne użytkowanie były jak najprostsze. Dzięki intuicyjnemu interfejsowi i zdalnemu sterowaniu, zarządzanie domem staje się łatwe, nawet dla osób, które nie są zaznajomione z technologią.",
            },
          ],
        },
        whyHydro: {
          title:
            "Dlaczego Hydro Innov to Najlepszy Wybór w Zakresie Inteligentnego Domu?",
          points: [
            "Kompleksowe Rozwiązania: Hydro Innov oferuje pełen wachlarz usług związanych z systemami inteligentnego domu – od doradztwa i projektowania, po instalację i wsparcie posprzedażowe. Nasze rozwiązania są skrojone na miarę, dzięki czemu Twój dom stanie się bardziej funkcjonalny i dostosowany do Twoich potrzeb.",
            "Bezpieczeństwo Na Pierwszym Miejscu: Zaufaj naszym systemom, które dbają o Twoje bezpieczeństwo. Zdalne monitorowanie, inteligentne alarmy, czujniki gazu i dymu – wszystko to stanowi część naszych systemów, które zapewniają ochronę na najwyższym poziomie.",
            "Zaawansowane Technologie dla Wymagających Klientów: Hydroinnov łączy najnowsze technologie w zakresie automatyki domowej z prostotą obsługi. Nasze systemy są kompatybilne z popularnymi platformami smart home, takimi jak Google Home czy Amazon Alexa, co umożliwia łatwą integrację z istniejącą infrastrukturą.",
            "Zrównoważony Rozwój i Efektywność Energetyczna: Dzięki naszym rozwiązaniom, Twoje urządzenia będą pracować wydajnie, zmniejszając zużycie energii i poprawiając efektywność całego systemu. Zainwestuj w rozwiązania, które pomogą Ci zadbać o planetę, a jednocześnie zaoszczędzą na rachunkach.",
          ],
        },
        installation: {
          title: "Jak Zainstalować System Inteligentnego Domu?",
          text: "Instalacja systemu inteligentnego domu z Hydro Innov jest szybka i łatwa. Nasi eksperci zadbają o to, aby cały proces przebiegał sprawnie, a system był w pełni dostosowany do Twoich potrzeb. Oferujemy pełne wsparcie na każdym etapie – od wyboru urządzeń po ich instalację i konfigurację.",
        },
        whyInvest: {
          title:
            "Dlaczego Warto Inwestować w System Inteligentnego Domu od Hydro Innov?",
          points: [
            "Zwiększenie Komfortu i Wydajności: Dzięki inteligentnemu zarządzaniu urządzeniami, Twój dom stanie się bardziej komfortowy i energooszczędny. Zautomatyzuj codzienne zadania i ciesz się wygodą, którą zapewnia nowoczesna technologia.",
            "Bezpieczeństwo i Spokój: Z systemem inteligentnego domu możesz czuć się bezpiecznie, wiedząc, że Twój dom jest monitorowany przez całą dobę. Dzięki powiadomieniom na telefonie będziesz zawsze na bieżąco.",
            "Personalizacja i Oszczędności: Nasze rozwiązania pozwalają na pełną personalizację ustawień, dzięki czemu dostosujesz dom do swojego trybu życia. Dodatkowo, systemy zarządzania energią pomagają zaoszczędzić na kosztach eksploatacyjnych.",
          ],
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov – Zrób Pierwszy Krok ku Inteligentnemu Domowi!",
          text: "Hydro Innov to firma, która oferuje kompleksowe i zaawansowane rozwiązania w zakresie systemów inteligentnego domu. Z nami stworzysz dom przyszłości, pełen nowoczesnych technologii, które zwiększą komfort, bezpieczeństwo i efektywność energetyczną.",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        finalSection: {
          title: "Zainwestuj w Inteligentny Dom – Zrób Krok ku Przyszłości!",
          text: "Zainwestuj w system inteligentnego domu od Hydro Innov i ciesz się nowoczesnym, funkcjonalnym oraz oszczędnym domem. Nasze technologie łączą wygodę, bezpieczeństwo i efektywność, oferując Ci najlepsze rozwiązania na rynku.",
        },
      },
    },
    english: {
      title: "Smart Home System – Optimize Your Home with Hydro Innov",
      heroText:
        "Want your home to be more convenient, economical, and secure? Hydro Innov offers comprehensive smart home system solutions that enable full control over every aspect of your interior. Our technologies combine comfort, safety, and energy efficiency, allowing you to manage your home from anywhere, ensuring the highest quality of life. Thanks to innovative systems, your home will become smarter, more functional, and environmentally friendly.",
      sections: {
        whatIs: {
          title: "What is a Smart Home System and What Benefits Does It Bring?",
          points: [
            {
              title: "Manage Your Home Remotely – Comfort at Your Fingertips",
              text: "Thanks to Hydro Innov's smart home system, you can control all devices in your home from one place, even when you're away. Controlling lighting, heating, air conditioning, or security systems has never been easier.",
            },
            {
              title:
                "Energy Savings – Take Care of the Environment and Finances",
              text: "Smart systems allow optimization of energy consumption in your home. Thanks to automatic adjustment of parameters such as temperature or lighting, smart home systems help save on energy costs, which has a positive impact on your bills and the environment.",
            },
            {
              title: "Security and Monitoring – Peace of Mind",
              text: "Smart home systems also include advanced security solutions. Thanks to cameras, motion sensors, alarms, and monitoring systems, you have full control over your home's security, regardless of where you are.",
            },
            {
              title:
                "Adaptation to Your Lifestyle – Personalization of Every Room",
              text: "Our systems enable personalization of settings in every room. From programmed lighting schedules to individually adjusted temperature settings – your home will respond to your needs in the most comfortable way.",
            },
            {
              title:
                "Easy Installation and Use – Simple Solutions for Everyone",
              text: "Hydro Innov's smart home system is designed so that its installation and daily use are as simple as possible. Thanks to an intuitive interface and remote control, home management becomes easy, even for people unfamiliar with technology.",
            },
          ],
        },
        whyHydro: {
          title: "Why is Hydro Innov the Best Choice for Smart Home?",
          points: [
            "Comprehensive Solutions: Hydro Innov offers a full range of services related to smart home systems – from consultation and design to installation and after-sales support. Our solutions are tailor-made, making your home more functional and adapted to your needs.",
            "Safety First: Trust our systems that care about your safety. Remote monitoring, smart alarms, gas and smoke sensors – all these are part of our systems that provide protection at the highest level.",
            "Advanced Technologies for Demanding Clients: Hydroinnov combines the latest technologies in home automation with ease of use. Our systems are compatible with popular smart home platforms such as Google Home or Amazon Alexa, enabling easy integration with existing infrastructure.",
            "Sustainable Development and Energy Efficiency: Thanks to our solutions, your devices will work efficiently, reducing energy consumption and improving the efficiency of the entire system. Invest in solutions that will help you take care of the planet while saving on bills.",
          ],
        },
        installation: {
          title: "How to Install a Smart Home System?",
          text: "Installing a smart home system with Hydro Innov is quick and easy. Our experts will ensure that the entire process runs smoothly and the system is fully adapted to your needs. We offer full support at every stage – from device selection to installation and configuration.",
        },
        whyInvest: {
          title: "Why Invest in a Smart Home System from Hydro Innov?",
          points: [
            "Increased Comfort and Efficiency: Thanks to intelligent device management, your home will become more comfortable and energy-efficient. Automate daily tasks and enjoy the convenience provided by modern technology.",
            "Security and Peace of Mind: With a smart home system, you can feel secure knowing that your home is monitored 24/7. Thanks to phone notifications, you'll always be up to date.",
            "Personalization and Savings: Our solutions allow full personalization of settings, allowing you to adapt your home to your lifestyle. Additionally, energy management systems help save on operating costs.",
          ],
        },
        contact: {
          title:
            "Contact Hydro Innov – Take the First Step Toward a Smart Home!",
          text: "Hydro Innov is a company that offers comprehensive and advanced solutions in the field of smart home systems. With us, you'll create the home of the future, full of modern technologies that will increase comfort, security, and energy efficiency.",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        finalSection: {
          title: "Invest in a Smart Home – Take a Step Toward the Future!",
          text: "Invest in a smart home system from Hydro Innov and enjoy a modern, functional, and economical home. Our technologies combine convenience, safety, and efficiency, offering you the best solutions on the market.",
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
      name: "Home Ventilation",
      polishName: "Wentylacja Domowa",
      link: "/hvac/home-ventilation",
    },
    {
      name: "Home Air Conditioning",
      polishName: "Klimatyzacja Domowa",
      link: "/hvac/home-air-conditioning",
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
                  ? "System inteligentnego domu"
                  : "Smart Home System"}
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
                    src="/images/smart-home-system.avif"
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

              {/* What Is Smart Home Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {currentContent.sections.whatIs.title}
                </h2>

                <ol className="list-decimal pl-6 space-y-6 text-gray-700 leading-relaxed">
                  {currentContent.sections.whatIs.points.map((point, index) => (
                    <li key={index}>
                      <p className="font-semibold mb-1">{point.title}</p>
                      <p>{point.text}</p>
                    </li>
                  ))}
                </ol>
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

              {/* Installation Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.installation.title}
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.installation.text}
                </p>
              </div>

              {/* Why Invest Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyInvest.title}
                </h2>

                <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                  {currentContent.sections.whyInvest.points.map(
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

              {/* Final Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.finalSection.title}
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.finalSection.text}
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

export default SmartHomeSystem;
