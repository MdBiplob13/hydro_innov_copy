/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Head from "next/head";



const CommercialVentilation = () => {
  // metadata section for Commercial Ventilation Systems page
  const metadata = {
    title: "Commercial Ventilation Systems | Hydroinnov HVAC",
    description:
      "Hydroinnov commercial ventilation systems deliver efficient airflow, superior indoor air quality, and energy savings for industrial and commercial spaces.",
    keywords:
      "commercial ventilation, industrial ventilation systems, airflow solutions, indoor air quality, energy-efficient ventilation, HVAC ventilation, warehouse ventilation, office ventilation, Hydroinnov",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/hvac/commercial-ventilation",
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
        "Wentylacja Komercyjna - Innowacyjne Rozwiązania Wentylacyjne od Hydro Innov",
      heroText:
        "Poszukujesz efektywnej i oszczędnej wentylacji komercyjnej dla swojego biznesu? W Hydro Innov wierzymy, że odpowiednia wentylacja to klucz do komfortu i efektywności pracy w każdym budynku. Oferujemy nowoczesne rozwiązania, które poprawiają jakość powietrza i redukują koszty energii.",
      sections: {
        whyChoose: {
          title: "Dlaczego Warto Wybrać Wentylację Komercyjną od Hydro Innov?",
          points: [
            {
              title: "Nowoczesne Technologie i Innowacyjność:",
              text: "Hydro Innov to firma, która łączy innowacje z praktycznymi rozwiązaniami. Nasze systemy wentylacyjne wykorzystują najnowsze technologie, zapewniając wysoką efektywność energetyczną i niezawodność.",
            },
            {
              title: "Efektywność Energetyczna – Oszczędzaj na Kosztach:",
              text: "Dbamy o środowisko naturalne i Twoje finanse. Nasze systemy wentylacyjne pomagają obniżyć zużycie energii i koszty operacyjne firmy.",
            },
            {
              title: "Dostosowanie do Potrzeb Twojej Firmy:",
              text: "Projektujemy systemy wentylacyjne dopasowane do biur, sklepów, magazynów oraz hal produkcyjnych.",
            },
            {
              title: "Cisza i Komfort:",
              text: "Nasze systemy działają wyjątkowo cicho, zapewniając komfortowe warunki pracy w każdym pomieszczeniu.",
            },
            {
              title: "Łatwość Obsługi i Szeroki Serwis:",
              text: "Intuicyjna obsługa oraz pełne wsparcie serwisowe na każdym etapie użytkowania systemu.",
            },
          ],
        },
        company: {
          title: "Hydroinnov – Firma, Która Zawsze Stawia Na Klienta",
          text1:
            "Hydro Innov sp. z o.o. to firma oferująca nowoczesne, energooszczędne rozwiązania wentylacyjne dla firm w Polsce i Europie.",
          text2:
            "Naszą misją jest budowanie długotrwałych relacji oraz realizacja projektów z najwyższą starannością.",
        },
        contact: {
          title: "Jak Możesz Skontaktować Się z Hydro Innov?",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Polska",
          email: "magda@hydroinnov.com",
        },
        whyChooseUs: {
          title: "Dlaczego Warto Wybrać Hydro Innov?",
          text: "Hydro Innov to firma z pasją do innowacji i technologii. Każdy projekt traktujemy indywidualnie, ponieważ rozumiemy, jak ważne jest zapewnienie optymalnych warunków pracy w Twoim obiekcie. Nasze rozwiązania wentylacyjne są zaprojektowane z myślą o Twoich potrzebach, a nasz zespół zawsze służy pomocą i fachowym doradztwem. Skontaktuj się z nami i dowiedz się, jak nasze systemy wentylacji komercyjnej mogą poprawić komfort i efektywność Twojego biznesu. Razem znajdziemy idealne rozwiązanie, które spełni wszystkie Twoje oczekiwania!",
        },
      },
    },
    english: {
      title:
        "Commercial Ventilation - Innovative Ventilation Solutions from Hydro Innov",
      heroText:
        "Looking for efficient and cost-effective commercial ventilation for your business? At Hydro Innov, we believe proper ventilation is the key to comfort and efficiency in every building. We offer modern solutions that improve air quality and reduce energy costs.",
      sections: {
        whyChoose: {
          title: "Why Choose Commercial Ventilation from Hydro Innov?",
          points: [
            {
              title: "Modern Technologies and Innovation:",
              text: "Hydro Innov is a company that combines innovation with practical solutions. Our ventilation systems use the latest technologies, ensuring high energy efficiency and reliability.",
            },
            {
              title: "Energy Efficiency – Save on Costs:",
              text: "We care about the environment and your finances. Our ventilation systems help reduce energy consumption and company operating costs.",
            },
            {
              title: "Customization to Your Company's Needs:",
              text: "We design ventilation systems tailored to offices, stores, warehouses, and production halls.",
            },
            {
              title: "Silence and Comfort:",
              text: "Our systems operate exceptionally quietly, providing comfortable working conditions in every room.",
            },
            {
              title: "Ease of Use and Comprehensive Service:",
              text: "Intuitive operation and full service support at every stage of system use.",
            },
          ],
        },
        company: {
          title: "Hydroinnov – A Company That Always Puts the Customer First",
          text1:
            "Hydro Innov sp. z o.o. is a company offering modern, energy-efficient ventilation solutions for companies in Poland and Europe.",
          text2:
            "Our mission is to build long-term relationships and execute projects with the utmost care.",
        },
        contact: {
          title: "How Can You Contact Hydro Innov?",
          company: "Hydroinnov sp. z o.o.",
          address: "Ul. Szlak 77/222",
          city: "31-153 Kraków, Poland",
          email: "magda@hydroinnov.com",
        },
        whyChooseUs: {
          title: "Why Choose Hydro Innov?",
          text: "Hydro Innov is a company passionate about innovation and technology. We approach each project individually because we understand how important it is to ensure optimal working conditions in your facility. Our ventilation solutions are designed with your needs in mind, and our team is always ready to help and provide expert advice. Contact us and find out how our commercial ventilation systems can improve the comfort and efficiency of your business. Together we will find the perfect solution that meets all your expectations!",
        },
      },
    },
  };

  const sidebarLinks = [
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
                  ? "Wentylacja komercyjna"
                  : "Commercial Ventilation"}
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
                    src="/images/Commercial-Ventilation-2.jpg"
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

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.company.text2}
                </p>
              </div>

              {/* Contact */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.contact.title}
                </h2>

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

              {/* Why Choose Hydro Innov Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {currentContent.sections.whyChooseUs.title}
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {currentContent.sections.whyChooseUs.text}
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

export default CommercialVentilation;
