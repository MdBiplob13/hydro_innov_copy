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
export const metadata = {
  metadataBase: new URL("https://hydroinnov.com"),
  title: "BioFloat Biological Water Solution | Hydroinnov",
  description: "BioFloat is an eco-friendly biological water treatment solution designed to enhance purification efficiency and support sustainable aquatic system performance.",
  keywords: "water filtration, solar panels, HVAC systems, renewable energy, home solutions, hydroinnov, poland",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "BioFloat Biological Water Solution | Hydroinnov",
    description: "BioFloat is an eco-friendly biological water treatment solution designed to enhance purification efficiency and support sustainable aquatic system performance.",
    url: "https://hydroinnov.com/water",
    siteName: "Hydroinnov Poland",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,  
        height: 630,
        alt: "Hydroinnov Poland - Innovative Water Solutions",
      },
    ],
    locale: "pl_PL", 
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BioFloat Biological Water Solution | Hydroinnov",
    description: "BioFloat is an eco-friendly biological water treatment solution designed to enhance purification efficiency and support sustainable aquatic system performance.",
    images: ["/og-image.jpg"],
  },
}


const Page = () => {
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
        const response = await langData(3); // Fetch the page data
        const thirdRes = await getThirdSec(3); // Fetch third section data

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
              href={`/hvac/order`}
              className="w-full h-full bg-white rounded text-[#393C41] font-semibold text-sm"
            >
              <button className="w-full h-full">
                {lang === "polish" ? "Zamów Teraz" : "Order Now"}
              </button>
            </Link>
            <Link
              href={"/hvac-virtual-consultations"}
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
                ? "Systemy wentylacji domowej z odzyskiem ciepła, czyli rekuperacją, oferują innowacyjny i energooszczędny sposób na poprawę jakości powietrza w pomieszczeniach przy jednoczesnym obniżeniu kosztów ogrzewania i chłodzenia. Przenosząc ciepło z powietrza wywiewanego do napływającego świeżego, systemy te utrzymują komfort cieplny, zapobiegają gromadzeniu się wilgoci i zwiększają efektywność energetyczną domu. Systemy rekuperacji są zgodne z nowoczesnymi normami energetycznymi, takimi jak WT 2021, a pod warunkiem profesjonalnej instalacji i konserwacji zapewniają długoterminowe korzyści środowiskowe i ekonomiczne."
                : "Home ventilation systems with heat recovery, or recuperation, offer an innovative and energy-efficient way to improve indoor air quality while reducing heating and cooling costs. By transferring heat from exhaust air to incoming fresh air, these systems maintain thermal comfort, prevent moisture buildup, and enhance home energy efficiency. Recuperation systems align with modern energy standards, such as WT 2021, and provide long-term environmental and economic benefits when professionally installed and maintained."}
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
            className="rounded"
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
      {/* <div className=" bg-black relative">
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
      </div> */}

      {/* new sec */}
      <div className="bg-black relative text-white">
        <div className="max-w-[1100px] mx-auto flex flex-col gap-10 max-xl:p-5 py-20">
          {/* first sec */}
          <div className="flex flex-col gap-5">
            <span className="md:text-2xl text-xl font-semibold">
              {lang === "polish"
                ? "Projektowanie Systemów Mechanicznej Wentylacji"
                : "Design of Mechanical Ventilation Systems"}
            </span>
            <div className="">
              <div className="relative max-w-[600px] w-full sm:h-[400px] h-[300px] lg:float-left mr-6 mb-6">
                <Image
                  src={"/images/mechanical-ventilation.jpg"}
                  alt="mechanical ventilation"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
              </div>
              <div className="space-y-5 font-medium max-md:text-sm">
                <p>
                  {lang === "polish"
                    ? "Starannie zaprojektowane i dobrze wykonane systemy wentylacji są fundamentem nowoczesnych budynków komercyjnych, domów jednorodzinnych, mieszkań oraz biur. Systemy te zapewniają skuteczną filtrację powietrza, usuwają nieprzyjemne zapachy oraz eliminują nadmiar wilgoci, która może sprzyjać rozwojowi szkodliwych mikroorganizmów. Właściwie zaplanowany system mechanicznej wentylacji nie tylko poprawia jakość powietrza, ale także maksymalizuje wydajność, skuteczność oraz optymalizację działania."
                    : "Carefully designed and well-constructed ventilation systems are a cornerstone of modern commercial buildings, single-family homes, apartments, and office spaces. These systems ensure efficient air filtration, remove unpleasant odors, and eliminate excess moisture, which can harbor harmful microorganisms. A properly planned mechanical ventilation system not only enhances air quality but also maximizes efficiency, effectiveness, and operational optimization."}
                </p>
                <p>
                  {lang === "polish"
                    ? "W Hydro Innov, specjalizujemy się w optymalizacji projektów wentylacyjnych, wykorzystując nasze doświadczenie, przestrzeganie standardów technicznych i prawnych oraz skrupulatną dbałość o szczegóły. Nasz zespół może udoskonalić większość istniejących projektów wentylacji, koncentrując się na każdym aspekcie systemu, aby zapewnić wymierne korzyści, w tym obniżenie kosztów materiałów i instalacji, poprawę wydajności systemu oraz eleganckie, estetyczne wykończenie. Zapraszamy do podzielenia się z nami swoim projektem, aby przekonać się, jak dokładnie przeanalizowane i starannie wykonane projekty wentylacji mogą przynieść realną różnicę."
                    : "At Hydro Innov, we specialize in optimizing ventilation projects, leveraging our expertise, adherence to technical and legal standards, and meticulous attention to detail. Our team can improve most existing ventilation designs, focusing on every aspect of the system to deliver tangible benefits, including reduced material and installation costs, improved system performance, and a polished, aesthetic finish. We welcome you to share your project with us to experience how thoroughly analyzed and thoughtfully executed ventilation designs can make a difference."}
                </p>
                <p>
                  {lang === "polish"
                    ? "Nasz zespół doświadczonych profesjonalistów oferuje kompleksowe usługi, w tym precyzyjne projekty systemów, modernizację, montaż oraz konserwację. Faza projektowa ma kluczowe znaczenie, ponieważ pozwala nam dostosować instalacje do konkretnych potrzeb i preferencji inwestorów, typu budynku oraz liczby użytkowników."
                    : "Our team of experienced professionals provides comprehensive services, including precise system designs, modernization, assembly, and maintenance. The design phase is pivotal, allowing us to tailor installations to the specific needs and preferences of investors, the building type, and the number of occupants."}
                </p>
              </div>
            </div>
          </div>
          {/* second sec */}
          <div className="flex flex-col gap-5">
            <span className="md:text-2xl text-xl font-semibold">
              {lang === "polish"
                ? "Wdrożenie Systemów Wentylacji i Klimatyzacji"
                : "Implementation of Ventilation and Air Conditioning Systems"}
            </span>
            <div className="">
              <div className="relative max-w-[600px] w-full sm:h-[400px] h-[300px] lg:float-left mr-6 mb-6">
                <Image
                  src={"/images/hvac.webp"}
                  alt="mechanical ventilation"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
              </div>
              <div className="space-y-5 font-medium max-md:text-sm">
                <p>
                  {lang === "polish"
                    ? "Nasze projekty mechanicznej wentylacji i klimatyzacji obejmują szczegółowy opis techniczny oraz graficzne rozmieszczenie wszystkich elementów systemu. Skrupulatnie przestrzegamy standardów technicznych i prawnych, określając minimalną wymaganą ilość dostarczanego powietrza, przeprowadzając analizy akustyczne oraz dostosowując parametry urządzeń do unikalnych cech budynku."
                    : "Our mechanical ventilation and air conditioning designs include a detailed technical description and a graphical layout of all system components. We adhere strictly to technical and legal standards, specifying the minimum required air supply, conducting acoustic analyses, and customizing device parameters to suit the building's unique characteristics."}
                </p>
                <p>
                  {lang === "polish"
                    ? "Zapewniamy wyjątkową jakość, wykorzystując sprawdzony sprzęt od renomowanych producentów oraz trwałe materiały. Nasze szczegółowe projekty, dostosowane do specyficznych potrzeb poszczególnych pomieszczeń i obiektów, zapewniają systemy, które są zarówno wysoce funkcjonalne, jak i łatwe w użyciu. Dodatkowo nasz proces projektowy dostarcza precyzyjnych szacunków kosztów, oferując przejrzystość i pewność planowania dla naszych klientów."
                    : "We ensure exceptional quality by utilizing proven equipment from reputable manufacturers and durable materials. Our detailed designs, tailored to the specific needs of individual rooms and facilities, deliver systems that are both highly functional and easy to use. Additionally, our design process provides precise cost estimates, offering transparency and planning confidence for our clients."}
                </p>
              </div>
            </div>
          </div>
          {/* thirst sec */}
          <div className="flex flex-col gap-5">
            <span className="md:text-2xl text-xl font-semibold">
              {lang === "polish"
                ? "Kompleksowe Usługi Wentylacji i Klimatyzacji"
                : "Comprehensive Ventilation and Air Conditioning Services"}
            </span>
            <div>
              <div className="relative max-w-[600px] w-full sm:h-[400px] h-[300px] lg:float-left mr-6 mb-6">
                <Image
                  src={"/images/Comprehensive Ventilation.png"}
                  alt="mechanical ventilation"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
              </div>
              <div className="space-y-5 font-medium max-md:text-sm">
                <p>
                  {lang === "polish"
                    ? "Niezależnie od tego, czy jesteś klientem indywidualnym, czy biznesowym, oferujemy kompleksowe usługi w zakresie projektowania systemów wentylacji i klimatyzacji. Zapewniamy elastyczność, fachowe doradztwo w wyborze optymalnych rozwiązań oraz wsparcie na każdym etapie realizacji projektu. Współpracując z Venteam, masz gwarancję najwyższej jakości usług, atrakcyjnych cen oraz systemów zaprojektowanych tak, aby działały wydajnie przez wiele lat. Zapraszamy do doświadczenia różnicy, jaką może przynieść nasza wiedza i doświadczenie."
                    : "Whether you are an individual or a business client, we offer end-to-end services in designing ventilation and air conditioning systems. We provide flexibility, expert guidance in selecting optimal solutions, and support at every stage of your project. By partnering with Venteam, you are assured of premium service quality, attractive pricing, and systems designed to perform efficiently for years to come. We invite you to experience the difference our expertise can make."}
                </p>
              </div>
            </div>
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
        <div className="max-w-[1100px] mx-auto max-xl:px-5">
          <h1 className="sm:text-2xl text-xl font-bold">
            {lang === "polish"
              ? "Klimatyzatory (Dom)"
              : "Air conditioning units (Home)"}
          </h1>
          {/* line 1 */}
          <div className="sm:pt-16 pt-14 space-y-5">
            <span className="text-lg font-semibold">
              {lang === "polish" ? "Projekt" : "Design"}
            </span>
            <div className="gap-x-24 pb-[32px] grid sm:grid-cols-2 gap-y-10">
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Wymiary jednostki" : "Unit Dimensions"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "810 mm (szer.) x 549 mm (wys.) x 165 mm (gł.)"
                    : "810 mm (W) x 549 mm (H) x 165 mm (D)"}
                </p>
              </div>

              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Przybory" : "Materials"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish"
                    ? "Zbudowany w 100% z metalowego korpusu, co zapewnia trwałość i elegancki wygląd."
                    : "Constructed with a 100% metal body, ensuring <br /> durability and a sleek appearance."}
                </p>
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15"></div>
          </div>
          {/* line 2 */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 mt-10">
              <span className="text-lg font-semibold">
                {lang === "polish" ? "Cechy" : "Features"}
              </span>
              <div className="gap-x-24 pb-[32px] grid xl:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-y-10">
                <div>
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "Wydajność chłodzenia"
                      : "Cooling Capacity"}
                  </small>
                  <p className="text-sm font-medium">
                    {lang === "polish"
                      ? "3100 - 10 000 BTU/godz"
                      : "3,100 - 10,000 BTU/h"}
                  </p>
                </div>
                <div>
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "Wydajność grzewcza"
                      : "Heating Capacity"}
                  </small>
                  <p className="text-sm font-medium">
                    {lang === "polish"
                      ? "2600 - 10 000 BTU/godz"
                      : "2,600 - 10,000 BTU/h"}
                  </p>
                </div>
                <div>
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "Tryb chłodzenia (zakres temperatur)"
                      : "Cooling Mode (Temperature Range)"}
                  </small>
                  <p className="text-sm font-medium max-sm:pr-5">
                    {lang === "polish"
                      ? "23°F (-5°C) do 109°F (43°C)"
                      : "23°F (-5°C) to 109°F (43°C)"}
                  </p>
                </div>
                <div>
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "Tryb ogrzewania (zakres temperatur)"
                      : "Heating Mode (Temperature Range)"}
                  </small>
                  <p className="text-sm font-medium">
                    {lang === "polish"
                      ? "0°F (-18°C) do 75°F (24°C)"
                      : "0°F (-18°C) to 75°F (24°C)"}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <span className="font-semibold text-white opacity-95">
                {lang === "polish"
                  ? "Efektywność energetyczna"
                  : "Energy Efficiency"}
              </span>
              <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-24 gap-y-5 pb-[32px]">
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "SEER (współczynnik sezonowej efektywności energetycznej)"
                      : "SEER (Seasonal Energy Efficiency Ratio)"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "16" : "16"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "EER (współczynnik efektywności energetycznej)"
                      : "EER (Energy Efficiency Ratio)"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "11" : "11"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "COP (współczynnik wydajności) przy 47°F (8°C)"
                      : "COP (Coefficient of performance) at 47°F (8°C)"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "3,43" : "3.43"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "COP (współczynnik wydajności) przy 17°F (-8°C)"
                      : "COP (Coefficient of performance) at 17°F (-8°C)"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "1.8" : "1.8"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish"
                      ? "COP (współczynnik wydajności) przy -15°C (5°F)"
                      : "COP (Coefficient of performance) at 5°F (-15°C)"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "1.6" : "1.6"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <span className="font-semibold text-white opacity-95">
                {lang === "polish" ? "Poziomy dźwięku" : "Sound Levels"}
              </span>
              <div className="flex gap-24 pb-[32px]">
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish" ? "Jednostka wewnętrzna" : "Indoor Unit"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "27/33/41 dB(A)" : "27/33/41 dB(A)"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <small className="opacity-50">
                    {lang === "polish" ? "Plenerowy" : "Outdoor"}
                  </small>
                  <span className="text-sm font-medium">
                    {lang === "polish" ? "38/45/51 dB(A)" : "38/45/51 dB(A)"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-24 pb-[32px]">
              <div className="flex flex-col">
                <small className="opacity-50">
                  {lang === "polish" ? "Chłodziwo" : "Refrigerant"}
                </small>
                <span className="text-sm font-medium">
                  {lang === "polish" ? "R410A" : "R410A"}
                </span>
              </div>
            </div>
            <div className="w-full h-[0.5px] bg-white opacity-15 mb-[40px]"></div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5">
              <span className="text-lg font-semibold pb-5">
                {lang === "polish"
                  ? "Dodatkowe funkcje"
                  : "Additional Features"}
              </span>
              <ul className="pb-[32px] grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-20 gap-y-7">
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Pompa ciepła napędzana inwerterem BLDC"
                    : "BLDC Inverter-driven Heat Pump"}
                </li>
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Nie jest wymagana żadna jednostka zewnętrzna — potrzebne są tylko dwa przejścia przez ścianę o średnicy 162 mm (6 cali)."
                    : "No Outdoor Unit Required—only two 6-inch (162 mm) wall penetrations needed"}
                </li>
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Łączność Wi-Fi z aplikacją na Androida/iOS"
                    : "WiFi connectivity with Android/iOS App"}
                </li>
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Funkcja automatycznego ponownego uruchomienia"
                    : "Auto Restart Function"}
                </li>
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Wbudowany podświetlany kontroler dotykowy"
                    : "Onboard Backlit Touch Controller"}
                </li>
                <li className="text-sm font-medium text-white opacity-80 list-disc">
                  {lang === "polish"
                    ? "Elegancka, smukła konstrukcja o głębokości zaledwie 6 cali (16 cm)"
                    : "Sleek, Slim Design with a depth of just 6 inches (16 cm)"}
                </li>
              </ul>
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
                  {lang === "polish" ? "Kompresor" : "Compressor"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "5-letnia gwarancja" : "5-year warranty"}
                </p>
              </div>
              <div>
                <small className="opacity-50">
                  {lang === "polish" ? "Strony" : "Parts"}
                </small>
                <p className="text-sm font-medium">
                  {lang === "polish" ? "2-letnia gwarancja" : "2-year warranty"}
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
                ? "Skonfiguruj swój system HVAC"
                : "Set Up Your HVAC System"}
            </h1>
            <p className="text-[13px] font-medium text-white opacity-90 max-sm:text-center">
              {lang === "polish"
                ? "Dostosuj projekt instalacji HVAC lub zarezerwuj wirtualną konsultację z naszym doradcą, aby poznać dostępne opcje."
                : "Customize your HVAC design or book a virtual consultation with our advisor to explore your options."}
            </p>
            <div className="flex max-sm:w-full max-sm:flex-col sm:justify-between gap-x-7 gap-y-5 sm:pr-3">
              <Link href={"/hvac/order"} className="w-full">
                <button className="w-full text-white hover:bg-white border-white hover:text-black border-[3px] py-2 rounded text-[13px] font-semibold transition-colors duration-300 ease-in-out">
                  {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                </button>
              </Link>
              <Link href={"/hvac-virtual-consultations"} className="w-full">
                <button className="w-full py-2 rounded text-white text-[13px] font-semibold bg-[#202123] hover:bg-[#393C41] transition-colors duration-300 ease-in-out">
                  {lang === "polish"
                    ? "Zarezerwuj Konsultację"
                    : "Book a Consultation"}
                </button>
              </Link>
            </div>
          </div>
          <div className="relative w-[300px] h-[400px]">
            <Image
              src={"/images/hvac-footer.png"}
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
