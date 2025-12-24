"use client";
import { AdvancedMarker, APIProvider, Map } from "@vis.gl/react-google-maps";
import NavBarVirtual from "../components/NavBarVirtual";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";

function Location() {
  const position = { lat: 50.07046775467772, lng: 19.94456087224538 };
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
    <div className="h-screen flex flex-col justify-between">
      <NavBarVirtual />
      <div className="max-w-[1100px] mx-auto w-full h-full px-5 flex flex-col justify-center gap-5 sm:py-10">
        <div className="flex flex-col gap-4">
          <span className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Lokalizacja" : "Location"}
          </span>
          <div className="flex flex-col text-sm font-medium opacity-80">
            <span>HYDRO INNOV sp. z o.o.</span>
            <span>Ul. Szlak 77/222</span>
            <span>31-153 KRAKOW </span>
            <span>{lang === "polish" ? "POLSKA" : "POLAND"}</span>
          </div>
        </div>
        <div className="w-full max-h-[500px] h-full">
          <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
            <Map
              defaultCenter={position}
              defaultZoom={20}
              mapId="EiFTemxhayA3Ny8yMjIvMjIyLCBLcmFrw7N3LCBQb2xhbmQiHxodChYKFAoSCWG-YkkbWxZHEcEAa6WrL823EgMyMjI"
            >
              <AdvancedMarker position={position} />
            </Map>
          </APIProvider>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Location;
