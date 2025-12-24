"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Footer = () => {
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
    <div className="w-full h-20 inline-flex items-center justify-center sm:gap-5 gap-2 text-black">
      <span className="text-xs font-semibold opacity-90">
        HydroInnov © 2025
      </span>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/legal"}>
          {lang === "polish" ? "Prywatność i Prawo" : "Privacy & Legal"}
        </Link>
      </button>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/contact"}>
          {lang === "polish" ? "Kontakt" : "Contact"}
        </Link>
      </button>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/location"}>
          {lang === "polish" ? "Lokalizacje" : "Locations"}
        </Link>
      </button>
    </div>
  );
};

export default Footer;
