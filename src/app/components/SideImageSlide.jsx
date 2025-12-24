"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const SideImageSlide = ({ data, page }) => {
  // State to store the current image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isCycling, setIsCycling] = useState(true);

  // Automatically cycle images every 5 seconds
  useEffect(() => {
    if (!isCycling || data.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % data.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [isCycling, data.length]);

  // Handle content click to change the image manually
  const handleContentClick = (index) => {
    setCurrentImageIndex(index); // Set the selected image index
    setIsCycling(true); // Start cycling from the selected image
  };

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

  // If no data is passed, display loading state
  if (!data || data.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-black pb-20 px-5 text-white">
      <div className="py-[200px] max-w-[1100px] mx-auto flex flex-col gap-20">
        <div className="flex max-lg:flex-col-reverse items-center justify-between max-sm:px-5 max-sm:gap-y-5 max-lg:gap-y-10 gap-x-16">
          <div className="space-y-8">
            {data.map((section, index) => (
              <div
                key={section.id}
                className={`space-y-2 cursor-pointer transition-all duration-500 ease-in-out overflow-hidden ${
                  currentImageIndex === index
                    ? "opacity-100 max-h-fit"
                    : "opacity-50 max-h-10"
                }`}
                onClick={() => handleContentClick(index)} // Clicking the content will update image
              >
                <h1 className="text-xl font-semibold text-white">
                  {section.title}
                </h1>
                <p
                  className={`text-[13px] font-medium text-white max-w-[800px]`}
                >
                  {section.subtitle}
                </p>
              </div>
            ))}
          </div>

          {/* Displaying the Image */}
          <div className="relative w-full h-[470px]">
            <Image
              src={data[currentImageIndex].photo} // Dynamic image source from data
              alt={`Image ${currentImageIndex + 1}`}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        </div>
        <div
          className={`flex-col gap-5 ${page === "water" ? "flex" : "hidden"}`}
        >
          <span className="text-xl font-bold">
            {lang === "polish" ? "Kluczowe cechy:" : "Key Features:"}
          </span>
          <ul className="flex flex-col gap-2 ml-10">
            <li className="text-sm font-medium opacity-90">
              <span className="text-base font-bold">
                {lang === "polish"
                  ? "Niestandardowy projekt:"
                  : "Custom Design:"}
              </span>{" "}
              {lang === "polish"
                ? "Dostosowane rozwiązania dopasowane do unikalnego kształtu i wymagań Twojego stawu lub zbiornika wodnego."
                : "Tailored solutions to fit the unique shape and requirements of your pond or water body."}
            </li>
            <li className="text-sm font-medium opacity-90">
              <span className="text-base font-bold">
                {lang === "polish" ? "Łatwa instalacja:" : "Easy Installation:"}
              </span>{" "}
              {lang === "polish"
                ? "Nie wymaga specjalistycznych narzędzi ani ekip — wystarczy umieścić pokrywy w zbiorniku wodnym."
                : "No need for specialized tools or crews—simply place the covers into your water body."}
            </li>
            <li className="text-sm font-medium opacity-90">
              <span className="text-base font-bold">
                {lang === "polish"
                  ? "Trwałe i odporne na warunki atmosferyczne:"
                  : "Durable and Weather-Resistant:"}
              </span>{" "}
              {lang === "polish"
                ? "Zaprojektowane, aby wytrzymać silne wiatry, burze i zmienne temperatury, zapewniając długotrwałą ochronę."
                : "Built to endure high winds, storms, and varying temperatures, ensuring long-term protection."}
            </li>
            <li className="text-sm font-medium opacity-90">
              <span className="text-base font-bold">
                {lang === "polish"
                  ? "Niskie koszty utrzymania:"
                  : "Low Maintenance:"}
              </span>{" "}
              {lang === "polish"
                ? "Całkowicie bezobsługowe, oszczędzając Twój czas i redukując koszty."
                : "Completely maintenance-free, saving you time and reducing ongoing costs."}
            </li>
            <li className="text-sm font-medium opacity-90">
              <span className="text-base font-bold">
                {lang === "polish"
                  ? "Kompleksowe wsparcie:"
                  : "Comprehensive Support:"}
              </span>{" "}
              {lang === "polish"
                ? "Dedykowana pomoc od początkowego projektu przez cały okres użytkowania systemu."
                : "Dedicated assistance from initial design through the entire lifespan of your system."}
            </li>
          </ul>
          <h1 className="font-medium">
            {lang === "polish"
              ? "Wybierz nasze modułowe pokrywy pływające, aby uzyskać niezawodne, wydajne i zrównoważone rozwiązanie do oczyszczania wody, które dostosowuje się do Twoich potrzeb i przetrwa próbę czasu."
              : "Choose our modular floating covers for a reliable, efficient, and sustainable water treatment solution that adapts to your needs and stands the test of time."}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default SideImageSlide;
