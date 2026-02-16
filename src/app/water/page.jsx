"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import ImageSlide from "../components/ImageSlide";
import SideImageSlide from "../components/SideImageSlide";
import Link from "next/link";
import { PropagateLoader } from "react-spinners";
import Header from "../components/Header";
import ThirdSec from "../components/ThirdSec";
import getThirdSec from "../lib/getThirdSec";
import BlackFooter from "../components/BlackFooter";
import langData from "../lib/langData";
import Head from "next/head";

const Page = () => {
  // metadata section for Water Management page
  const metadata = {
    title: "Sustainable Water Management | Hydroinnov",
    description:
      "Explore advanced water treatment solutions by Hydroinnov in Poland. We deliver sustainable water systems and innovative engineering solutions. Learn more today.",
    keywords:
      "sustainable water management, water treatment solutions, water systems Poland, Hydroinnov water, innovative water engineering, water filtration Poland, advanced water treatment, sustainable water systems, water purification, Poland water solutions",
    ogImage: "/og-image.jpg",
    url: "https://hydroinnov.com/water",
  };

  const [allData, setAllData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [thirdSection, setthirdSection] = useState(null);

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

  // Dynamically choose the section based on the locale (polish or default)
  const getSectionData = (sectionName) => {
    if (lang === "polish") {
      return allData?.[`${sectionName}Pol`] || {}; // If locale is Polish, get the Polish section
    }
    return allData?.[sectionName] || {}; // Otherwise, return the default section
  };

  // Destructure data for ease of use in sections
  const firstSection = getSectionData("firstSection");
  const secondSection = getSectionData("secondSection");
  const [fourthSection, setFourthSection] = useState([null]);
  const fifthSection = getSectionData("fifthSection");
  const sixthSection = getSectionData("sixthSection");
  const seventhSection = getSectionData("seventhSection");
  const eighthSection = getSectionData("eighthSection");
  const ninethSection = getSectionData("ninethSection");
  const tenthSection = getSectionData("tenthSection");

  const [videoSrc, setVideoSrc] = useState("");
  const [isActive, setIsActive] = useState("");

  // Handle button click to change video source
  const changeVideo = (newVideoSrc) => {
    // Only change the video if the source has changed
    if (newVideoSrc !== videoSrc) {
      const videoElement = document.getElementById("videoPlayer");
      if (videoElement) {
        // Pause and reset only if the video is changing
        videoElement.pause();
        videoElement.load();
      }
      setVideoSrc(newVideoSrc);
    }
  };

  // Handle changing active state
  const changeActive = (active) => {
    setIsActive(active);
  };

  // Fetch the data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all page data and third section data
        const response = await langData(1); // Fetch the page data
        const thirdRes = await getThirdSec(1); // Fetch third section data

        setthirdSection(thirdRes[0]);
        setAllData(response); // Set the fetched page data

        // Set initial video source for the fourth section if available
        if (lang === "polish" && response?.fourthSectionPol?.length > 0) {
          setFourthSection(response.fourthSectionPol); // Fetch the Polish version of the fourth section
          setVideoSrc(response.fourthSectionPol[0]?.video || ""); // Set the first video from fourthSectionPol
          setIsActive(response.fourthSectionPol[0]?.video || ""); // Set the active video
        } else if (response?.fourthSection?.length > 0) {
          setFourthSection(response.fourthSection); // Fetch the default version of the fourth section
          setVideoSrc(response.fourthSection[0]?.video || ""); // Set the first video from fourthSection
          setIsActive(response.fourthSection[0]?.video || ""); // Set the active video
        }
        setLoading(false); // Data is now loaded
      } catch (error) {
        console.error("Error fetching page data:", error);
        setLoading(false); // Stop loading in case of error
      }
    };

    fetchData();
  }, [lang]); // Only run once when the component mounts

  useEffect(() => {
    // Only update the video player when `videoSrc` changes
    if (videoSrc && videoSrc.length > 0) {
      const videoElement = document.getElementById("videoPlayer");
      if (videoElement) {
        videoElement.src = videoSrc;
        videoElement.play(); // Play the new video
      }
    }
  }, [videoSrc]); // This effect only runs when `videoSrc` changes

  // Show loading spinner or message if data is still being fetched
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PropagateLoader />
      </div>
    );
  }

  // Return early if the data is not available (error fallback)
  if (!allData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Error loading data. Please try again later.</p>
      </div>
    );
  }

  if (videoSrc.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PropagateLoader />
      </div>
    );
  }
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
      {/* sec 1 */}
      <Header />
      <div className="w-full h-screen relative">
        <video className="w-full h-full object-cover" autoPlay muted loop>
          <source src={firstSection?.video} type="video/webm" />
        </video>
        <div className="absolute top-0 left-0 bottom-0 right-0 flex flex-col items-center justify-between sm:my-16 my-10">
          <div className="text-center space-y-2 mt-24">
            <h1 className="xl:text-4xl text-2xl font-bold text-white">
              {firstSection.title}
            </h1>
            <h1 className="text-[13px] font-semibold text-white max-w-[1100px] px-5">
              {firstSection.subtitle}
            </h1>
          </div>
          <div className="flex max-sm:flex-col items-center justify-between gap-5 max-w-[544px] w-full sm:h-[40px] h-[100px] max-sm:px-5">
            <Link
              href={`/water/order`}
              className="w-full h-full bg-white rounded text-[#393C41] font-semibold text-sm"
            >
              <button className="w-full h-full">
                {lang === "polish" ? "Zamów Teraz" : "Order Now"}
              </button>
            </Link>
            <Link
              href={"/water-virtual-consultations"}
              className="w-full h-full hover:bg-white rounded border-[3px] text-white hover:text-[#393C41] border-white text-sm font-semibold transition-all duration-300"
            >
              <button className="w-full h-full">
                {lang === "polish"
                  ? "Umów Konsultację"
                  : "Schedule a Consultation"}
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* sec 2 */}
      <div className="text-center bg-white text-black sm:pt-[120px] pt-10 sm:px-[48px] px-5 pb-[40px] space-y-2">
        <h1 className="sm:text-2xl text-[22px] text-[#171A20] font-bold opacity-90">
          {secondSection.title}
        </h1>
        <p className="max-w-2xl mx-auto text-sm text-gray-700 font-medium opacity-90">
          {secondSection.subtitle}
        </p>
      </div>

      {/* sec 3 */}
      <div
        className="w-full h-screen bg-cover bg-center relative"
        style={{ backgroundImage: `url('${secondSection?.photo}')` }}
      >
        <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-white to-transparent"></div>
      </div>

      {/* sec 4 */}
      <ThirdSec data={thirdSection} />

      {/* sec 5 */}
      <div className="w-full sm:h-screen h-[120vh] relative">
        <video
          id="videoPlayer"
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
        >
          <source src={videoSrc} type="video/webm" />
        </video>
        <div className="absolute top-0 left-0 right-0 bottom-[70%] bg-gradient-to-b from-black to-transparent"></div>
        <div className="absolute top-28 left-0 w-full h-auto">
          <div className="max-w-[1100px] mx-auto flex flex-col gap-y-5 max-lg:px-5">
            <h1 className="text-2xl font-bold text-white">
              {lang === "polish"
                ? "Zoptymalizuj oczyszczanie ścieków w sposób zrównoważony"
                : "Optimize Your Wastewater Treatment Sustainably"}
            </h1>
            <p className="text-[13px] font-medium opacity-90 text-white">
              {lang === "polish"
                ? "Poznaj w pełni zintegrowany, niskoenergetyczny ekosystem uzdatniania wody dzięki naszym innowacyjnym produktom. Nasze segmentowe pływające pokrywy działają bez zużycia energii, podczas gdy nasze energooszczędne systemy napowietrzania działają płynnie pod spodem, umożliwiając przepływ powietrza bez gromadzenia się osadów i zapewniając łatwą konserwację w razie potrzeby. Wspólnie nasze połączone rozwiązania maksymalizują efektywność energetyczną, zmniejszają wpływ na środowisko i obniżają całkowite koszty energii elektrycznej. Skorzystaj z zachęt podatkowych i elastycznych opcji finansowania, aby zapewnić najlepszą wartość dla swojego systemu uzdatniania wody."
                : "Experience a fully integrated low-energy water treatment ecosystem with our innovative products. Our segmented floating covers operate without any energy consumption, while our energy-efficient aeration systems work seamlessly underneath, allowing air to pass through without buildup and ensuring easy maintenance when needed. Together, our interconnected solutions maximize energy efficiency, reduce environmental impact, and lower your overall electricity costs. Take advantage of tax incentives and flexible financing options to secure the best value for your water treatment system."}
            </p>
          </div>
        </div>
        <div className="absolute sm:bottom-20 bottom-10 left-0 w-full max-lg:px-5 z-10">
          <div className="max-w-[700px] mx-auto space-y-2">
            {/* Buttons to change video */}
            <div className="flex items-center gap-x-2 mb-4">
              {fourthSection.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    changeVideo(item?.video);
                    changeActive(item?.video);
                  }}
                  className={`size-3 rounded-full transition-all duration-500 ${
                    isActive === item?.video ? "bg-white" : "bg-[#5C5E62]"
                  }`}
                ></button>
              ))}
            </div>

            {/* Content based on active video */}
            {fourthSection.map((item, index) => (
              <div
                key={index}
                className={`space-y-2 ${
                  isActive === item?.video ? "block" : "hidden"
                }`}
              >
                <h1 className="sm:text-lg sm:font-bold font-semibold text-white">
                  {item?.tag}
                </h1>
                <p className="text-[13px] font-medium text-white">
                  {item?.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-[70%] left-0 right-0 bottom-0 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      {/* sec 6 */}
      <div className="sm:h-screen flex flex-col items-center justify-center gap-y-8 bg-black">
        <div className="relative max-w-[1100px] w-full h-[580px]">
          <Image
            src={fifthSection?.photo}
            alt=""
            layout="fill"
            objectFit="cover"
          />
        </div>

        <div className="max-w-[1130px] mx-auto flex max-sm:flex-col justify-between max-sm:gap-y-5 max-sm:px-5 max-sm:mb-16">
          <h1 className="sm:text-2xl text-xl font-bold text-white w-[70%]">
            {fifthSection?.title}
          </h1>
          <p className="w-full text-[13px] font-medium text-white">
            {fifthSection?.subtitle}
          </p>
        </div>
      </div>

      {/* sec 7 */}
      <ImageSlide data={sixthSection} />

      {/* sec 8 */}
      <div className=" bg-black relative">
        <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-black to-transparent z-10"></div>
        <div className="w-full sm:h-screen flex max-sm:flex-col max-sm:gap-y-5 sm:items-end relative">
          <div className="sm:absolute sm:top-0 sm:left-0 w-full sm:h-full">
            <Image
              src={seventhSection?.photo}
              alt="lights-stay-on-desktop"
              width={1900}
              height={1200}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-[1100px] mx-auto flex max-sm:flex-col sm:gap-x-10 gap-y-5 z-10 max-lg:px-5 mb-20">
            <h1 className="text-2xl sm:font-bold font-semibold sm:w-[60%] text-white">
              {seventhSection?.title}
            </h1>
            <p className="text-[13px] text-white opacity-90">
              {seventhSection?.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-black text-white">
        <div className="w-full sm:h-auto flex flex-col justify-between max-w-[1100px] mx-auto sm:gap-20 gap-10 px-5 py-20">
          <div className="w-full flex max-lg:flex-col-reverse items-center justify-between sm:gap-10 h-full">
            <div className="space-y-5">
              <h1 className="text-2xl font-bold sm:max-w-[250px]">
                {eighthSection?.title}
              </h1>
              <p className="text-sm font-medium opacity-90 max-w-[400px]">
                {eighthSection?.subtitle}
              </p>
            </div>
            <div className="relative md:w-[728px] md:h-[728px] w-full h-[500px]">
              <Image
                src={eighthSection?.photo}
                alt="mobile-app"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
          <div className="flex flex-col mb-32 gap-10 xl:gap-20">
            <div className="w-full flex max-sm:flex-col justify-between lg:gap-32 gap-10">
              <div className="space-y-3">
                <span className="text-xl font-bold">
                  {eighthSection?.titleone}
                </span>
                <p className="text-sm font-medium opacity-90">
                  {eighthSection?.subtitleone}
                </p>
              </div>
              <div className="space-y-3">
                <span className="text-xl font-bold">
                  {eighthSection?.titletwo}
                </span>
                <p className="text-sm font-medium opacity-90">
                  {eighthSection?.subtitletwo}
                </p>
              </div>
              <div className="space-y-3">
                <span className="text-xl font-bold">
                  {eighthSection?.titlethree}
                </span>
                <p className="text-sm font-medium opacity-90">
                  {eighthSection?.subtitlethree}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <span className="text-xl font-bold">
                {lang === "polish" ? "Kluczowe cechy:" : "Key Features:"}
              </span>
              <ul className="flex flex-col gap-2 ml-10">
                <li className="text-sm font-medium opacity-90">
                  <span className="text-base font-bold">
                    {lang === "polish"
                      ? "Trwałe materiały:"
                      : "Durable Materials:"}
                  </span>{" "}
                  {lang === "polish"
                    ? "Geomembrany o długiej żywotności, wytrzymujące setki lat."
                    : "Long-lasting geomembranes with lifespans of hundreds of years."}
                </li>
                <li className="text-sm font-medium opacity-90">
                  <span className="text-base font-bold">
                    {lang === "polish"
                      ? "Odporność chemiczna:"
                      : "Chemical Resistant:"}
                  </span>{" "}
                  {lang === "polish"
                    ? "Wytrzymują kontakt z różnymi chemikaliami bez degradacji."
                    : "Withstand exposure to various chemicals without degrading."}
                </li>
                <li className="text-sm font-medium opacity-90">
                  <span className="text-base font-bold">
                    {lang === "polish"
                      ? "Wszechstronne zastosowania:"
                      : "Versatile Applications:"}
                  </span>{" "}
                  {lang === "polish"
                    ? "Nadają się do zastosowań w kontroli odpadów, zanieczyszczeń i nie tylko."
                    : "Suitable for waste containment, contaminant control, and more."}
                </li>
                <li className="text-sm font-medium opacity-90">
                  <span className="text-base font-bold">
                    {lang === "polish"
                      ? "Niestandardowe rozwiązania:"
                      : "Custom Solutions:"}
                  </span>{" "}
                  {lang === "polish"
                    ? "Szeroki zakres materiałów dostosowanych do specyficznych wymagań Twojego projektu."
                    : "A range of materials to fit the specific requirements of your project."}
                </li>
                <li className="text-sm font-medium opacity-90">
                  <span className="text-base font-bold">
                    {lang === "polish"
                      ? "Zwiększona ochrona:"
                      : "Enhanced Protection:"}
                  </span>{" "}
                  {lang === "polish"
                    ? "Połączenie z wykładzinami gruntowymi lub geowłókninami dla lepszej szczelności."
                    : "Combine with soil liners or geotextiles for superior containment."}
                </li>
              </ul>
              <h1>
                {lang === "polish"
                  ? "Wybierz nasze wysokiej jakości geomembrany, aby zapewnić niezawodne i zrównoważone rozwiązania w zarządzaniu odpadami, które chronią środowisko dla przyszłych pokoleń."
                  : "Choose our high-quality geomembranes to ensure reliable and sustainable waste management solutions that protect the environment for generations to come."}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full sm:h-screen max-sm:flex max-sm:flex-col gap-5 relative bg-black">
        <Image
          src={ninethSection?.photo}
          alt=""
          width={1000}
          height={1000}
          className="sm:absolute sm:top-0 sm:left-0 max-w-full w-full sm:max-h-full h-full min-h-[400px] object-cover"
        />
        <div className="max-w-[1100px] mx-auto flex h-full sm:items-end text-white sm:pb-16 px-5">
          <div className="w-full h-fit z-[1] flex gap-5 max-md:flex-col">
            <span className="text-2xl font-bold md:max-w-[250px] md:w-full">
              {ninethSection.title}
            </span>
            <p className="text-sm font-medium opacity-90">
              {ninethSection?.subtitle}
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-black to-transparent"></div>
      </div>

      {/* sec 9 */}
      <SideImageSlide data={tenthSection} page="water" />

      {/* footer */}
      <div className="bg-black py-[108px] text-white">
        <div className="max-w-[1100px] mx-auto max-xl:px-5">
          {lang === "polish" ? (
            <h1 className="sm:text-2xl text-xl font-bold">
              Specyfikacja pływającej pokrywy
            </h1>
          ) : (
            <h1 className="sm:text-2xl text-xl font-bold">
              Floating cover <span className="font-semibold">Specs</span>
            </h1>
          )}

          {/* line 1 */}
          <div className="sm:pt-16 pt-14 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Projekt" : "Design"}
            </span>
            <div className="gap-x-24 pb-[32px] grid grid-cols-1 gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Wymiary" : "Dimensions"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "Średnica 4” lub 8”."
                    : "4” or 8” in diameter"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Przybory" : "Materials"}
                </small>
                <p className="text-sm font-medium text-pretty">
                  {lang === "polish"
                    ? "Nasze modułowe pływające pokrowce są wykonane z kompozytu polimerowego polietylenu o dużej gęstości (HDPE 5502), wzmocnionego stabilizatorami UV i czarnymi barwnikami. Ten doskonały materiał skutecznie zastępuje tradycyjną przednią warstwę szkła, zapewniając trwałą i sprężystą barierę. Nasze pokrywy, specjalnie dobrane pod kątem bezpieczeństwa w kontakcie z żywnością i wodą pitną dla ludzi, zapewniają zarówno bezpieczeństwo, jak i wydajność systemu uzdatniania wody."
                    : "Our modular floating covers are crafted from high-density polyethylene (HDPE 5502) polymer composite, enhanced with UV stabilizers and black colorants. This superior material effectively replaces the traditional front glass layer, providing a durable and resilient barrier. Specifically selected to be safe for contact with human food and drinking water, our covers ensure both safety and performance in your water treatment system."}
                </p>
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15"></div>
          </div>
          {/* line 2 */}
          <div className="pt-10 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Cechy" : "Features"}
            </span>
            <div className="pb-[32px] grid xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Waga" : "Weight"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "do 14 kg/m2" : "up to 14 kg/m2"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Maks. odporność na wiatr"
                    : "Max. wind resistance"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "120 mil na godzinę" : "120 Mph"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Temperatura pracy"
                    : "Operating Temperature"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "od -60°C do +80°C"
                    : "-60°C up to +80°C"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Liczba na metr kwadratowy"
                    : "Number per square meter"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "28 lub 108" : "28 or 108"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Liczba na metr kwadratowy"
                    : "Number per square foot"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "3 lub 10" : "3 or 10"}
                </p>
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15 mb-[40px]"></div>
          </div>
          {/* line 3 */}
          <div className="pt-10 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Gwarancja" : "Warranty"}
            </span>
            <div className="sm:flex sm:gap-x-24 pb-[32px] max-sm:grid max-sm:grid-cols-2 max-sm:gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Gwarancja" : "Warranty"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "10 lat gwarancji" : "10-year warranty"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Długość życia" : "Lifespan"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "Szacowana długość życia 25 lat"
                    : "25 years estimated lifespan"}
                </p>
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15 mb-[40px]"></div>
          </div>
          {/* line 4 */}
          {/* <div className="pt-10 flex flex-col gap-y-5">
            <span className="text-lg font-semibold">Other</span>
            <small className="underline underline-offset-4 underline-thickness cursor-pointer">
              Owner&apos;s Manual
            </small>
          </div> */}
        </div>
      </div>
      {/* sec 13 */}
      <div className="sm:h-screen bg-black">
        <div className="max-w-[1100px] mx-auto h-full flex max-sm:flex-col items-center justify-between sm:gap-x-20 max-xl:px-5 max-sm:py-20">
          <div className="flex flex-col max-sm:items-center gap-y-4">
            <h1 className="text-2xl font-bold text-white">
              {lang === "polish"
                ? "Zaprojektuj swój modułowy system osłon"
                : "Design your modular cover system"}
            </h1>
            <p className="text-[13px] font-medium text-white opacity-90 max-sm:text-center">
              {lang === "polish"
                ? "Dostosuj swoją pływającą osłonę lub zarezerwuj wirtualną konsultację z naszym doradcą, aby poznać dostępne opcje."
                : "Customize your floating cover or book a virtual consultation with our advisor to explore your options."}
            </p>
            <div className="flex max-sm:w-full max-sm:flex-col sm:justify-between gap-x-7 gap-y-5 sm:pr-3">
              <Link href={"/water/order"} className="w-full">
                <button className="w-full text-white hover:bg-white border-white hover:text-black border-[3px] py-2 rounded text-[13px] font-semibold transition-colors duration-300 ease-in-out">
                  {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                </button>
              </Link>
              <Link href={"/water-virtual-consultations"} className="w-full">
                <button className="w-full py-2 rounded text-white text-[13px] font-semibold bg-[#202123] hover:bg-[#393C41] transition-colors duration-300 ease-in-out">
                  {lang === "polish"
                    ? "Zarezerwuj Konsultację"
                    : "Book a Consultation"}
                </button>
              </Link>
            </div>
          </div>
          <div className="relative w-[300px] h-[250px]">
            <Image
              src={"/images/water-footer.png"}
              alt=""
              layout="fill"
              objectFit="cover"
            />
          </div>
        </div>
      </div>
      <BlackFooter />
    </>
  );
};

export default Page;
