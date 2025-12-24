"use client";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
// button color #133871

const homeData = [
  {
    title: "Innovating Water, Inspiring Health",
    titlePol: "Innowacyjna woda, inspirujące zdrowie",
    description:
      "Transforming the essence of life with cutting-edge technology for a healthier tomorrow",
    descriptionPol:
      "Przekształcanie istoty życia dzięki najnowocześniejszej technologii dla zdrowszego jutra",
    backgroundImage: "/images/water.webp",
    link1: "/water",
    link2: "/water/order",
  },
  {
    title: "Harness Solar Energy",
    titlePol: "Wykorzystaj energię słoneczną",
    description: "Save Money, Power Your Home and Apartment Efficiently",
    descriptionPol:
      "Oszczędzaj pieniądze, wydajnie zasilaj swój dom i mieszkanie",
    backgroundImage: "/images/solar-panels-desktop.webp",
    link1: "/solarpanels",
    link2: "/solarpanels/order",
  },
  {
    title: "GUARANTEE OF QUALITY, COMFORT AND SAVINGS",
    titlePol: "GWARANCJA JAKOŚCI, KOMFORTU I OSZCZĘDNOŚCI",
    description:
      "Experience Comfort, Save Energy, and Enjoy Superior Quality HVAC Solutions",
    descriptionPol:
      "Poczuj komfort, oszczędzaj energię i ciesz się najwyższej jakości rozwiązaniami HVAC",
    backgroundImage: "/images/hvac.webp",
    link1: "/hvac",
    link2: "/hvac/order",
  },
];

export default function Home() {
  const [lang, setLang] = useState("");

  useEffect(() => {
    // Check if the code is running in the browser (i.e., window is defined)
    if (typeof window !== "undefined") {
      const existingLang = localStorage.getItem("lang");

      if (existingLang) {
        // If the lang is found in localStorage, set it to the state
        setLang(existingLang);
      } else {
        // If no lang is found, set a default value in both localStorage and state
        const defaultLang = "polish"; // Example default language
        localStorage.setItem("lang", defaultLang);
        setLang(defaultLang);
      }
    }
  }, []);
  return (
    <div className="relative text-white">
      <Header />
      {homeData?.map((home, index) => {
        return (
          <div
            key={index}
            className="w-full h-screen bg-cover bg-center flex flex-col items-center justify-between pb-20 md:pt-20 pt-10"
            style={{ backgroundImage: `url(${home.backgroundImage})` }}
          >
            <div className="text-center md:space-y-10 space-y-5">
              <h1 className="sm:text-[45px] text-4xl font-semibold leading-[3rem]">
                {lang === "polish" ? home.titlePol : home.title}
              </h1>
              <h1 className="sm:text-[34px] font-medium text-xl sm:leading-[2.7rem]">
                {lang === "polish" ? home.descriptionPol : home.description}
              </h1>
            </div>
            <div className="flex items-center justify-between sm:gap-x-5 gap-x-2 max-w-[544px] w-full sm:h-[40px] h-[35px] max-sm:px-5">
              <Link
                href={home.link2}
                className="w-full h-full flex items-center justify-center text-sm font-semibold bg-[#3E6AE1] rounded text-white"
              >
                {lang === "polish" ? "Zamów Teraz" : "Order Now"}
              </Link>
              <Link
                href={home.link1}
                className="w-full h-full flex items-center justify-center text-sm font-semibold bg-white rounded text-[#393C41]"
              >
                {lang === "polish" ? "Dowiedz Się Więcej" : "Learn More"}
              </Link>
            </div>
          </div>
        );
      })}
      <Footer />
    </div>
  );
}
