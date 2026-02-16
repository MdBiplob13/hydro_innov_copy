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
  // metadata section for Solar Panel Solutions page
  const metadata = {
    title: "Solar Panel Solutions | Hydroinnov Renewable Energy",
    description:
      "Explore Hydroinnov's solar panel solutions for sustainable energy. Efficient, industrial-grade solar systems designed to optimize performance and reduce costs.",
    keywords:
      "solar panel solutions, renewable energy systems, industrial solar panels, sustainable energy, photovoltaic systems, solar power optimization, energy cost reduction, Hydroinnov solar, Poland solar energy",
    ogImage: "/og-image.jpg", 
    url: "https://hydroinnov.com/solarpanels",
  };

  const [loading, setLoading] = useState(true);
  const [allData, setAllData] = useState(null);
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

  // Sync video player with state change (optional, for extra control)
  useEffect(() => {
    const videoElement = document.getElementById("videoPlayer");
    if (videoElement && videoSrc) {
      // When videoSrc changes, load the new video
      videoElement.src = videoSrc;
      videoElement.play(); // Play the video after the source is set
    }
  }, [videoSrc]); // This effect only runs when videoSrc changes

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all page data and third section data
        const response = await langData(2); // Fetch the page data
        const thirdRes = await getThirdSec(2); // Fetch third section data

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
              href={`/solarpanels/order`}
              className="w-full h-full bg-white rounded text-[#393C41] font-semibold text-sm"
            >
              <button className="w-full h-full">
                {lang === "polish" ? "Zamów Teraz" : "Order Now"}
              </button>
            </Link>
            <Link
              href={"/solar-virtual-consultations"}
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
        style={{ backgroundImage: `url('${secondSection.photo}')` }}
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
                ? "Zasilaj swój dom lub mieszkanie w sposób zrównoważony"
                : "Power Your Home or apartment Sustainably"}
            </h1>
            <p className="text-[13px] font-medium opacity-90 text-white">
              {lang === "polish"
                ? "Poznaj w pełni zintegrowany ekosystem czystej energii dzięki naszym produktom — zaprojektowanym z myślą o bezproblemowym wytwarzaniu, użytkowaniu, przechowywaniu i ładowaniu. Nasze wzajemnie połączone produkty maksymalizują efektywność energetyczną, zmniejszają wpływ na środowisko i pomagają oszczędzać koszty."
                : "Experience a fully integrated clean energy ecosystem with our products—designed to generate, use, store, and charge seamlessly. Our interconnected products maximize energy efficiency, reduce environmental impact, and help you save on costs."}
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

        <div className="max-w-[1130px] mx-auto flex max-sm:flex-col justify-between max-sm:gap-y-5 max-lg:px-5 max-sm:mb-16">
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
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black to-transparent z-10"></div>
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
          <div className="w-full flex max-sm:flex-col justify-between lg:gap-32 gap-10 mb-32">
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
      </div>

      {/* sec 9 */}
      <SideImageSlide data={tenthSection} />

      {/* footer */}
      <div className="bg-black py-[108px] text-white">
        <div className="max-w-[1100px] mx-auto max-sm:px-5">
          <h1 className="sm:text-2xl text-xl font-bold">
            {lang === "polish"
              ? "Specyfikacje systemu paneli słonecznych"
              : "Solar Panel System Specs"}
          </h1>
          {/* line 1 */}
          <div className="sm:pt-16 pt-14 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Projekt" : "Design"}
            </span>
            <div className="sm:flex sm:gap-x-24 pb-[32px] max-sm:grid max-sm:grid-cols-2 max-sm:gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Wymiary" : "Dimensions"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "2054 mm x 1080 mm x 2 mm(łącznie z ramą)"
                    : "2054mm x 1080mm x 2mm(including frame)"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Wymiary falownika"
                    : "Inverter Dimensions"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "380 mm x 309 mm x 49 mm"
                    : "380mm x 309mm x 49mm"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Przybory" : "Materials"}
                </small>
                {lang === "polish" ? (
                  <p className="text-sm font-medium">
                    Polimer organiczny <br />
                    kompozyt, który zastępuje <br />
                    typowa przednia warstwa szklana panelu.
                  </p>
                ) : (
                  <p className="text-sm font-medium">
                    An organic polymer <br /> composite that replaces the <br />{" "}
                    typical front glass layer of a panel.
                  </p>
                )}
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15"></div>
          </div>
          {/* line 2 */}
          <div className="pt-10 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Cechy" : "Features"}
            </span>
            <div className="sm:flex sm:gap-x-24 pb-[32px] max-sm:grid max-sm:grid-cols-2 max-sm:gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Moc" : "Wattage"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "Maks. moc wyjściowa: 430 Wp"
                    : "Max. output power: 430 Wp"}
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
                    ? "od -40°C do +80°C"
                    : "-40°C up to +80°C"}
                </p>
              </div>
              <div className="flex sm:gap-x-10 max-sm:justify-between max-sm:col-span-2">
                <div className="max-sm:w-full">
                  <small className="opacity-50">
                    {lang === "polish" ? "Moc falownika" : "Inverter Power"}
                  </small>
                  {lang === "polish" ? (
                    <p className="text-sm font-medium max-sm:pr-5">
                      {lang === "polish" ? "" : ""}
                      1.6 kW / 2 kW / 2.4 kW / 3.3
                      <br className="max-sm:hidden" /> kW{" "}
                      <br className="max-sm:hidden" /> 98% efficiency
                    </p>
                  ) : (
                    <p className="text-sm font-medium max-sm:pr-5">
                      {lang === "polish" ? "" : ""}
                      1,6 kW / 2 kW / 2,4 kW / 3,3
                      <br className="max-sm:hidden" /> kW{" "}
                      <br className="max-sm:hidden" /> Sprawność 98%.
                    </p>
                  )}
                </div>
                <div className="max-sm:w-full">
                  <small className="opacity-50">
                    {lang === "polish" ? "Orzecznictwo" : "Certification"}
                  </small>
                  {lang === "polish" ? (
                    <p className="text-sm font-medium">
                      IEC/UL 61730, na liście CEC, <br />
                      IEC 61215, EN 62920:2017
                    </p>
                  ) : (
                    <p className="text-sm font-medium">
                      IEC / UL 61730, CEC Listed, <br /> IEC 61215, EN
                      62920:2017
                    </p>
                  )}
                </div>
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
                {lang === "polish" ? (
                  <p className="text-sm font-medium">
                    25-letnia wydajność <br />
                    gwarancja
                  </p>
                ) : (
                  <p className="text-sm font-medium">
                    25-year performance <br /> guarantee
                  </p>
                )}
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish"
                    ? "Gwarancja na falownik"
                    : "Inverter Warranty"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "12 lat" : "12 years"}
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
        <div className="max-w-[1100px] mx-auto h-full flex max-sm:flex-col items-center justify-between sm:gap-x-20 max-sm:px-5 max-sm:py-20">
          <div className="flex flex-col max-sm:items-center gap-y-4">
            <h1 className="text-2xl font-bold text-white">
              {lang === "polish"
                ? "Skonfiguruj swój system solarny"
                : "Set Up Your Solar System"}
            </h1>
            <p className="text-[13px] font-medium text-white opacity-90 max-sm:text-center">
              {lang === "polish"
                ? "Dostosuj swój projekt solarny lub umów się na wirtualną konsultację z naszym doradcą, aby poznać dostępne opcje."
                : "Customize your solar design or book a virtual consultation with our advisor to explore your options."}
            </p>
            <div className="flex max-sm:w-full max-sm:flex-col sm:justify-between gap-x-7 gap-y-5 sm:pr-3">
              <Link href={"/solarpanels/order"} className="w-full">
                <button className="w-full text-white hover:bg-white border-white hover:text-black border-[3px] py-2 rounded text-[13px] font-semibold transition-colors duration-300 ease-in-out">
                  {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                </button>
              </Link>
              <Link href={"/solar-virtual-consultations"} className="w-full">
                <button className="w-full py-2 rounded text-white text-[13px] font-semibold bg-[#202123] hover:bg-[#393C41] transition-colors duration-300 ease-in-out">
                  {lang === "polish"
                    ? "Zarezerwuj Konsultację"
                    : "Book a Consultation"}
                </button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src={"/images/install-solar-desktop.webp"}
              alt=""
              width={742}
              height={421}
            />
          </div>
        </div>
      </div>
      <BlackFooter />
    </>
  );
};

export default Page;
