/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";



const HomeAirConditioning = () => {
  // metadata section for Home Air Conditioning page
  const metadata = {
    title: "Home Air Conditioning | Efficient HVAC Solutions | Hydroinnov",
    description:
      "Hydroinnov home air conditioning systems deliver reliable cooling, energy efficiency, and comfort for residential spaces. Upgrade your HVAC experience today.",
    keywords:
      "home air conditioning, residential cooling systems, energy-efficient AC, house air conditioner, home HVAC cooling, reliable cooling, comfort cooling, residential HVAC, Hydroinnov AC, Poland air conditioning",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/hvac/home-air-conditioning",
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
        "Klimatyzacja Domowa – Komfort, Na Który Zasługujesz z Hydro Innov",
      heroText:
        "Zadbaj o idealny klimat w swoim domu przez cały rok! Klimatyzacja domowa od Hydro Innov to innowacyjne rozwiązania, które zapewnią Ci chłodzenie latem i komfortowe ciepło w zimie. Nasze systemy klimatyzacyjne zostały zaprojektowane z myślą o efektywności energetycznej, łatwej obsłudze i nowoczesnym designie, dzięki czemu Twój dom stanie się jeszcze bardziej komfortowy i przyjazny.",
      sections: {
        whyInvest: {
          title: "Klimatyzacja Domowa – Dlaczego To Inwestycja w Twój Komfort?",
          points: [
            {
              title: "Klimat Idealny przez Cały Rok",
              text: "Dzięki klimatyzacji domowej od Hydro Innov możesz cieszyć się świeżym i chłodnym powietrzem nawet w najgorętsze dni. Co więcej, nasze systemy nie tylko chłodzą, ale także ogrzewają w zimie, zapewniając stały komfort niezależnie od pory roku.",
            },
            {
              title:
                "Nowoczesna Technologia, Ekstremalna Efektywność Energetyczna",
              text: "Nasze urządzenia charakteryzują się niskim zużyciem energii, co przekłada się na mniejsze rachunki za prąd. Systemy klimatyzacyjne Hydro Innov wykorzystują technologię, która zmienia sposób, w jaki myślisz o zużyciu energii – mniej kosztów, więcej komfortu.",
            },
            {
              title: "Cisza Pracy, Pełny Komfort",
              text: "Zdajemy sobie sprawę, że w domu liczy się cisza. Dlatego nasze klimatyzatory pracują wyjątkowo cicho, nie zakłócając Twojego spokoju. Dzięki zaawansowanej technologii możesz cieszyć się chłodnym powietrzem bez nieprzyjemnych hałasów.",
            },
            {
              title: "Łatwe Sterowanie i Automatyzacja",
              text: "Dzięki funkcjom zdalnego sterowania, możesz zarządzać temperaturą swojego domu z dowolnego miejsca. Ustawienia klimatyzacji możesz dostosować przez aplikację mobilną lub pilot, zapewniając sobie wygodę użytkowania, niezależnie od tego, gdzie jesteś.",
            },
            {
              title: "Design Dopasowany do Wnętrz",
              text: "Klimatyzatory Hydro Innov są nie tylko funkcjonalne, ale również eleganckie. Ich nowoczesny design sprawia, że doskonale komponują się z każdym wnętrzem, nie przytłaczając przestrzeni. To elegancka forma funkcjonalności.",
            },
          ],
        },
        advantages: {
          title: "Zalety Klimatyzacji Domowej w Twoim Mieszkaniu",
          text1:
            "Optymalna Temperatura, Bez Kompromisów: Oferujemy rozwiązania, które pozwolą Ci cieszyć się idealną temperaturą w każdym pomieszczeniu. Klimatyzacja Hydro Innov nie tylko chłodzi, ale i filtruje powietrze, usuwając zanieczyszczenia, takie jak kurz, pyłki czy smog. To idealne rozwiązanie dla osób z alergiami i problemami oddechowymi.",
          text2:
            "Personalizacja Temperatury w Każdym Pomieszczeniu: Z naszą klimatyzacją masz pełną kontrolę nad temperaturą w różnych częściach domu. Dzięki inteligentnym systemom zarządzania, dostosujesz temperaturę w salonie, sypialni czy kuchni, zapewniając komfortową atmosferę w każdym zakątku.",
          text3:
            "Inwestycja w Ekologiczne Rozwiązania: Klimatyzacja domowa Hydro Innov to także ekologia. Nasze urządzenia są energooszczędne i przyjazne dla środowiska, co jest istotne w dobie dbania o naszą planetę. Dzięki zastosowanej technologii odzysku ciepła zmniejszasz swój ślad węglowy, co pozytywnie wpływa na ekosystem.",
        },
        whyHydro: {
          title: "Dlaczego Hydro Innov to Twoje Zaufane Źródło Klimatyzacji?",
          points: [
            "Zaawansowana Technologia: Klimatyzacja domowa od Hydro Innov jest efektywna, energooszczędna i cicha, dzięki nowoczesnym rozwiązaniom technologicznym. Stosujemy innowacyjne technologie, które gwarantują niezawodność i długowieczność systemów.",
            "Kompleksowa Obsługa i Profesjonalne Doradztwo: Nasze wsparcie nie kończy się na sprzedaży. Hydro Innov oferuje pełną obsługę, od doradztwa, przez projektowanie systemu, aż po instalację i serwis. Nasz zespół ekspertów pomoże Ci dobrać najlepsze rozwiązanie klimatyzacyjne, które będzie w pełni dopasowane do Twoich potrzeb.",
            "Szeroka Oferta, Dostosowana do Każdego Domu: Hydroinnov oferuje różne modele klimatyzatorów, które mogą być dostosowane do wielkości Twojego domu i wymagań. Niezależnie od tego, czy potrzebujesz urządzenia do niewielkiego mieszkania, czy do dużego domu jednorodzinnego – mamy dla Ciebie idealne rozwiązanie.",
          ],
        },
        contact: {
          title:
            "Skontaktuj się z Hydro Innov i Zainwestuj w Komfort Swojego Domu!",
          text: "Nasze rozwiązania klimatyzacyjne to inwestycja w zdrowie, komfort i oszczędności. Chcesz poznać szczegóły? Skontaktuj się z nami i dowiedz się, jak nasze klimatyzatory mogą poprawić jakość powietrza w Twoim domu!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyChoose: {
          title: "Dlaczego Warto Wybrać Klimatyzację Domową od Hydro Innov?",
          points: [
            "Bezkompromisowa Wydajność i Oszczędność: W Hydro Innov zależy nam na tym, abyś czuł się komfortowo, ale i oszczędnie. Nasze systemy klimatyzacyjne oferują nie tylko idealne warunki w domu, ale także minimalizują zużycie energii, co przekłada się na niższe rachunki.",
            "Cisza i Komfort w Każdym Pokoju: Dzięki innowacyjnej technologii, nasze klimatyzatory działają w sposób niemal bezgłośny. Ciesz się chłodnym powietrzem bez hałasu, który mógłby zakłócać spokój w Twoim domu.",
            "Technologia Dopasowana do Ciebie: Dzięki inteligentnym systemom sterowania, masz pełną kontrolę nad temperaturą, wilgotnością i jakością powietrza w swoim domu. Dopasuj ustawienia do swoich potrzeb i ciesz się komfortem przez cały rok.",
          ],
        },
      },
    },
    english: {
      title: "Home Air Conditioning – The Comfort You Deserve with Hydro Innov",
      heroText:
        "Ensure perfect climate in your home all year round! Home air conditioning from Hydro Innov are innovative solutions that will provide you with cooling in summer and comfortable warmth in winter. Our air conditioning systems have been designed with energy efficiency, easy operation, and modern design in mind, making your home even more comfortable and friendly.",
      sections: {
        whyInvest: {
          title:
            "Home Air Conditioning – Why is This an Investment in Your Comfort?",
          points: [
            {
              title: "Perfect Climate All Year Round",
              text: "Thanks to home air conditioning from Hydro Innov, you can enjoy fresh and cool air even on the hottest days. Moreover, our systems not only cool but also heat in winter, providing constant comfort regardless of the season.",
            },
            {
              title: "Modern Technology, Extreme Energy Efficiency",
              text: "Our devices are characterized by low energy consumption, which translates into lower electricity bills. Hydro Innov air conditioning systems use technology that changes the way you think about energy consumption - less cost, more comfort.",
            },
            {
              title: "Silent Operation, Full Comfort",
              text: "We realize that silence matters at home. That's why our air conditioners operate exceptionally quietly, without disturbing your peace. Thanks to advanced technology, you can enjoy cool air without unpleasant noises.",
            },
            {
              title: "Easy Control and Automation",
              text: "Thanks to remote control functions, you can manage your home's temperature from anywhere. You can adjust air conditioning settings via mobile app or remote control, ensuring convenient use, regardless of where you are.",
            },
            {
              title: "Design Matched to Interiors",
              text: "Hydro Innov air conditioners are not only functional but also elegant. Their modern design makes them perfectly complement any interior without overwhelming the space. It's an elegant form of functionality.",
            },
          ],
        },
        advantages: {
          title: "Advantages of Home Air Conditioning in Your Apartment",
          text1:
            "Optimal Temperature, No Compromises: We offer solutions that allow you to enjoy perfect temperature in every room. Hydro Innov air conditioning not only cools but also filters air, removing pollutants such as dust, pollen, or smog. This is an ideal solution for people with allergies and respiratory problems.",
          text2:
            "Personalization of Temperature in Every Room: With our air conditioning, you have full control over temperature in different parts of the house. Thanks to intelligent management systems, you can adjust temperature in the living room, bedroom, or kitchen, ensuring a comfortable atmosphere in every corner.",
          text3:
            "Investment in Ecological Solutions: Home air conditioning from Hydro Innov is also about ecology. Our devices are energy-efficient and environmentally friendly, which is important in an era of caring for our planet. Thanks to the heat recovery technology used, you reduce your carbon footprint, which positively affects the ecosystem.",
        },
        whyHydro: {
          title: "Why is Hydro Innov Your Trusted Source of Air Conditioning?",
          points: [
            "Advanced Technology: Home air conditioning from Hydro Innov is efficient, energy-saving, and quiet, thanks to modern technological solutions. We use innovative technologies that guarantee system reliability and longevity.",
            "Comprehensive Service and Professional Advice: Our support doesn't end with the sale. Hydro Innov offers full service, from consultation, through system design, to installation and service. Our team of experts will help you choose the best air conditioning solution that will be fully tailored to your needs.",
            "Wide Range, Adapted to Every Home: Hydroinnov offers various air conditioner models that can be adapted to the size of your home and requirements. Whether you need a device for a small apartment or a large single-family home - we have the perfect solution for you.",
          ],
        },
        contact: {
          title: "Contact Hydro Innov and Invest in Your Home Comfort!",
          text: "Our air conditioning solutions are an investment in health, comfort, and savings. Want to know the details? Contact us and find out how our air conditioners can improve the air quality in your home!",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyChoose: {
          title: "Why Choose Home Air Conditioning from Hydro Innov?",
          points: [
            "Uncompromising Performance and Savings: At Hydro Innov, we care about you feeling comfortable but also saving. Our air conditioning systems offer not only perfect conditions at home but also minimize energy consumption, resulting in lower bills.",
            "Silence and Comfort in Every Room: Thanks to innovative technology, our air conditioners operate almost silently. Enjoy cool air without noise that could disturb the peace in your home.",
            "Technology Tailored to You: Thanks to intelligent control systems, you have full control over temperature, humidity, and air quality in your home. Adjust settings to your needs and enjoy comfort all year round.",
          ],
        },
      },
    },
  };

  const sidebarLinks = [
    {
      name: "Commercial Ventilation",
      polishName: "Wentylacja komercyjna",
      link: "/hvac/commercial-ventilation",
    },
    {
      name: "Commercial Air Conditioning",
      polishName: "Wentylacja domowa",
      link: "/hvac/commercial-air-conditioning",
    },
    {
      name: "Home Ventilation",
      polishName: "Wentylacja domowa",
      link: "/hvac/home-ventilation",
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
                {lang === "polish"
                  ? "Klimatyzacja domowa"
                  : "Home Air Conditioning"}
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
                    src="/images/home-air-conditioning.jpg"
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

              {/* Why Invest Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {currentContent.sections.whyInvest.title}
                </h2>

                <ol className="list-decimal pl-6 space-y-6 text-gray-700 leading-relaxed">
                  {currentContent.sections.whyInvest.points.map(
                    (point, index) => (
                      <li key={index}>
                        <p className="font-semibold mb-1">{point.title}</p>
                        <p>{point.text}</p>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              {/* Advantages Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.advantages.title}
                </h2>

                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>{currentContent.sections.advantages.text1}</p>
                  <p>{currentContent.sections.advantages.text2}</p>
                  <p>{currentContent.sections.advantages.text3}</p>
                </div>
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

              {/* Why Choose Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyChoose.title}
                </h2>

                <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                  {currentContent.sections.whyChoose.points.map(
                    (point, index) => (
                      <li key={index}>{point}</li>
                    ),
                  )}
                </ul>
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

export default HomeAirConditioning;
