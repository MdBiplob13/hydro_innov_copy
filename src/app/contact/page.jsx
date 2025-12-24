"use client";
import React, { useEffect, useState } from "react";
import NavBarVirtual from "../components/NavBarVirtual";
import Footer from "../components/Footer";

const Contact = () => {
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
      <div className="flex flex-col gap-10 max-w-[1100px] mx-auto px-5 sm:pt-16 h-full">
        <span className="text-4xl font-semibold text-black -z-[2]">
          {lang === "polish" ? "Kontakt" : "Contact Us"}
        </span>
        <p className="text-sm font-medium text-black opacity-90 -z-[2]">
          {lang === "polish"
            ? "W Hydroinnov cenimy każde zapytanie i zobowiązujemy się do udzielania szybkich, przemyślanych odpowiedzi na Twoje pytania i wątpliwości. Niezależnie od tego, czy szukasz informacji na temat naszych innowacyjnych rozwiązań, chcesz omówić konkretne wymagania, czy po prostu dowiedzieć się więcej o tym, co robimy, nasz zespół jest tutaj, aby Ci pomóc. Twoja wiadomość jest dla nas ważna, a my staramy się odpowiadać tak szybko, jak to możliwe. Skontaktuj się z nami za pomocą formularza kontaktowego, e-maila lub telefonu — z przyjemnością nawiążemy kontakt i zobaczymy, jak możemy wspierać Twoje potrzeby. Dziękujemy, że rozważasz Hydroinnov jako swojego zaufanego partnera."
            : "At Hydroinnov, we value every inquiry and are committed to providing prompt, thoughtful responses to your questions and concerns. Whether you're seeking information about our innovative solutions, have specific requirements to discuss, or simply want to learn more about what we do, our team is here to assist you. Your message is important to us, and we strive to reply as quickly as possible. Feel free to reach out through the provided contact form, email, or phone—we look forward to connecting with you and exploring how we can support your needs. Thank you for considering Hydroinnov as your trusted partner."}
        </p>

        <span className="text-sm font-medium -z-[2]">
          {lang === "polish" ? "E-mail: " : "Email: "}
          <a
            href="mailto:magda@hydroinnov.com"
            className="underline font-medium text-blue-500 hover:text-black transition-colors duration-300 ease-in-out"
          >
            magda@hydroinnov.com
          </a>
        </span>
        <div className="flex flex-col">
          <span className="text-lg font-medium text-black opacity-95 -z-[2]">
            {lang === "polish" ? "Adres" : "Address"}
          </span>
          <small className="text-sm font-medium opacity-90 -z-[2]">
            HYDRO INNOV sp. z o.o.
          </small>
          <small className="text-sm font-medium opacity-90 -z-[2]">
            Ul. Szlak 77/222
          </small>
          <small className="text-sm font-medium opacity-90 -z-[2]">
            31-153 KRAKÓW
          </small>
          <small className="text-sm font-medium opacity-90 -z-[2]">
            {lang === "polish" ? "POLSKA" : "POLAND"}
          </small>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
