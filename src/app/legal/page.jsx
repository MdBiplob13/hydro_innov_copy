"use client";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Legal() {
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
    <div>
      <Header />
      <div
        className="w-full h-[600px] bg-center bg-cover"
        style={{ backgroundImage: `url('images/privacy&legal.webp')` }}
      >
        <h1 className="max-w-[1100px] mx-auto pt-20 text-white text-4xl font-semibold sm:px-5 max-sm:text-center">
          {lang === "polish"
            ? "Prywatność i Zastrzeżenia Prawne"
            : "Privacy and Legal"}
        </h1>
      </div>
      <div className="max-w-[1100px] mx-auto w-full bg-white flex flex-col pt-16 pb-20 max-xl:px-5">
        {/* introduction */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Wstęp" : "Introduction"}
          </h1>
          <p className="text-[13px] font-medium opacity-80 text-black">
            {lang === "polish"
              ? "Witamy na stronie Hydroinnov.com (&quot;my&quot;, &quot;nasza&quot; lub &quot;nas&quot;). Twoja prywatność jest dla nas ważna, dlatego zobowiązujemy się do ochrony danych osobowych, które nam udostępniasz. Niniejsze Zastrzeżenia dotyczące Prywatności i Prawa wyjaśniają, w jaki sposób zbieramy, wykorzystujemy i udostępniamy Twoje dane osobowe, a także jakie masz prawa w związku z tymi informacjami. Korzystając z naszej strony internetowej, akceptujesz warunki opisane poniżej."
              : "Welcome to Hydroinnov.com (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). Your privacy is important to us, and we are committed to protecting the personal information you share with us. This Privacy and Legal Notice explains how we collect, use, and disclose your personal data, as well as your rights regarding this information. By using our website, you agree to the terms outlined below."}
          </p>
        </div>
        {/* privacy policy */}
        <div className="flex flex-col gap-10 pt-16">
          <span className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Polityka prywatności" : "Privacy Policy"}
          </span>
          {/* no.1 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "1. Informacje, które zbieramy"
                : "1. Information We Collect"}
            </span>
            <div>
              <span className="font-medium">
                {lang === "polish"
                  ? "Możemy zbierać następujące rodzaje danych osobowych od Ciebie:"
                  : "We may collect the following types of personal information from you:"}
              </span>
              <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Dane identyfikacyjne: Imię i nazwisko, adres e-mail, numer telefonu oraz adres pocztowy."
                    : "Personal Identifiers: Name, email address, phone number, and mailing address."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Informacje o koncie: Nazwa użytkownika, hasło i preferencje."
                    : "Account Information: Username, password, and preferences."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Dane dotyczące korzystania: Adres IP, typ przeglądarki, system operacyjny oraz interakcje z naszą stroną internetową."
                    : "Usage Data: IP address, browser type, operating system, and interaction with our website."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Cookies: Dane zbierane za pomocą plików cookies i podobnych technologii."
                    : "Cookies: Data collected via cookies and similar technologies."}
                </li>
              </ol>
            </div>
          </div>
          {/* no.2 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "2. W jaki sposób wykorzystujemy Twoje dane"
                : "2. How We Use Your Information"}
            </span>
            <div>
              <span className="font-medium">
                {lang === "polish"
                  ? "Wykorzystujemy Twoje dane osobowe do:"
                  : "We use your personal information to:"}
              </span>
              <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Świadczenia i ulepszania naszych usług."
                    : "Provide and improve our services."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Odpowiadania na Twoje zapytania i prośby o wsparcie."
                    : "Respond to your inquiries and support requests."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Wysyłania komunikatów promocyjnych (za Twoją zgodą)."
                    : "Send promotional communications (with your consent)."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Spełniania obowiązków prawnych."
                    : "Comply with legal obligations."}
                </li>
              </ol>
            </div>
          </div>
          {/* no.3 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "3. Udostępnianie Twoich danych"
                : "3. Sharing Your Information"}
            </span>
            <div>
              <span className="font-medium">
                {lang === "polish"
                  ? "Nie sprzedajemy ani nie wynajmujemy Twoich danych osobowych. Możemy je jednak udostępniać:"
                  : "We do not sell or rent your personal information. However, we may share it with:"}
              </span>
              <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Dostawcom usług: W celu hostingu strony internetowej, przetwarzania płatności lub marketingu e-mailowego."
                    : "Service Providers: For website hosting, payment processing, or email marketing."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Organom ścigania: W przypadku wymogu prawnego lub ochrony naszych praw."
                    : "Legal Authorities: When required by law or to protect our rights."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Przekazania w ramach transakcji biznesowych: W przypadku fuzji, sprzedaży lub przejęcia."
                    : "Business Transfers: In case of a merger, sale, or acquisition."}
                </li>
              </ol>
            </div>
          </div>
          {/* no.4 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish" ? "4. Twoje prawa" : "4. Your Rights"}
            </span>
            <div>
              <span className="font-medium">
                {lang === "polish"
                  ? "W zależności od Twojej lokalizacji, możesz mieć następujące prawa:"
                  : "Depending on your location, you may have the following rights:"}
              </span>
              <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Dostęp i poprawa swoich danych osobowych."
                    : "Access and correct your personal information."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Żądanie usunięcia swoich danych."
                    : "Request deletion of your data."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Sprzeciw wobec przetwarzania lub ograniczenie przetwarzania."
                    : "Object to or restrict processing."}
                </li>
                <li className="text-sm font-medium opacity-80">
                  {lang === "polish"
                    ? "Wycofanie zgody na komunikaty marketingowe."
                    : "Withdraw consent for marketing communications."}
                </li>
              </ol>
            </div>
          </div>
          <span className="font-medium opacity-90 text-black">
            {lang === "polish"
              ? "Aby skorzystać z tych praw, skontaktuj się z nami pod adresem "
              : "To exercise these rights, contact us at "}
            <a
              href="mailto:magda@hydroinnov.com"
              className="underline text-blue-500 hover:text-black transition-colors duration-300 ease-in-out"
            >
              magda@hydroinnov.com
            </a>
          </span>
        </div>
        {/* Legal notice */}
        <div className="flex flex-col gap-10 pt-16">
          <span className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Zastrzeżenia Prawne" : "Legal Notice"}
          </span>
          {/* no.1 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "1. Własność intelektualna"
                : "1. Intellectual Property"}
            </span>
            <span className="font-medium">
              {lang === "polish"
                ? "Wszystkie treści na tej stronie, w tym teksty, obrazy, logo i projekt, są własnością HydroInnov lub jej licencjodawców. Nieautoryzowane użycie jest zabronione."
                : "All content on this website, including text, images, logos, and design, is the property of HydroInnov or its licensors. Unauthorized use is prohibited."}
            </span>
          </div>
          {/* no.2 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "2. Wyłączenie odpowiedzialności"
                : "2. Disclaimers"}
            </span>
            <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
              <li className="text-sm font-medium opacity-80">
                {lang === "polish"
                  ? "Dokładność treści: Staramy się zapewnić dokładność wszystkich informacji, ale nie gwarantujemy jej."
                  : "Content Accuracy: We strive to ensure all information is accurate but do not guarantee it."}
              </li>
              <li className="text-sm font-medium opacity-80">
                {lang === "polish"
                  ? "Linki do stron trzecich: Nie odpowiadamy za treści lub praktyki dotyczące prywatności na stronach internetowych, do których prowadzą linki."
                  : "Third-Party Links: We are not responsible for the content or privacy practices of linked websites."}
              </li>
            </ol>
          </div>
          {/* no.3 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "3. Ograniczenie odpowiedzialności"
                : "3. Limitation of Liability"}
            </span>
            <span className="font-medium">
              {lang === "polish"
                ? "W zakresie dozwolonym przez prawo, nie ponosimy odpowiedzialności za jakiekolwiek szkody wynikające z korzystania z tej strony internetowej."
                : "To the extent permitted by law, we are not liable for any damages resulting from the use of this website."}
            </span>
          </div>
        </div>
        {/* cookies */}
        <div className="flex flex-col gap-10 pt-16">
          <span className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Polityka Cookies" : "Cookie Policy"}
          </span>
          {/* no.1 */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-black text-lg">
              {lang === "polish"
                ? "Używamy plików cookies do:"
                : "We use cookies to:"}
            </span>
            <ol className="flex flex-col gap-2 list-disc pt-2 pl-5">
              <li className="text-sm font-medium opacity-80">
                {lang === "polish"
                  ? "Poprawy Twojego doświadczenia przeglądania."
                  : "Improve your browsing experience."}
              </li>
              <li className="text-sm font-medium opacity-80">
                {lang === "polish"
                  ? "Analizy ruchu na stronie internetowej."
                  : "Analyze website traffic."}
              </li>
              <li className="text-sm font-medium opacity-80">
                {lang === "polish"
                  ? "Personalizacji treści i reklam."
                  : "Personalize content and ads."}
              </li>
            </ol>
          </div>
          <span className="font-medium opacity-95 text-black">
            {lang === "polish"
              ? "Możesz zarządzać preferencjami dotyczącymi plików cookies w ustawieniach swojej przeglądarki."
              : "You can manage your cookie preferences in your browser settings."}
          </span>
        </div>
        <div className="flex flex-col pt-16">
          <span className="text-2xl font-semibold text-black">
            {lang === "polish" ? "Kontakt" : "Contact Us"}
          </span>
          <span className="font-semibold text-black opacity-95 mt-4">
            {lang === "polish"
              ? "Jeśli masz pytania dotyczące niniejszych Zastrzeżeń dotyczących Prywatności i Prawa, skontaktuj się z nami:"
              : "If you have questions about this Privacy and Legal Notice, please contact us at:"}
          </span>
          <span className="font-medium opacity-90 text-black">
            {lang === "polish" ? "E-mail: " : "Email: "}
            <a
              href="mailto:magda@hydroinnov.com"
              className="underline text-blue-500 hover:text-black transition-colors duration-300 ease-in-out"
            >
              magda@hydroinnov.com
            </a>
          </span>
          <p className="font-medium text-sm text-black opacity-80 mt-4">
            {lang === "polish"
              ? "W Hydroinnov cenimy każde zapytanie i dokładamy wszelkich starań, aby zapewnić szybkie i przemyślane odpowiedzi na Twoje pytania i wątpliwości. Niezależnie od tego, czy szukasz informacji na temat naszych innowacyjnych rozwiązań, masz konkretne wymagania &quot;&&quot;do omówienia, czy po prostu chcesz dowiedzieć się więcej o naszej działalności, nasz zespół jest tu, aby Ci pomóc. Twoja wiadomość jest dla nas ważna i staramy się odpowiadać tak szybko, jak to możliwe. Skontaktuj się z nami za pośrednictwem udostępnioneg&quot;&&quot;o formularza kontaktowego, e-maila lub telefonu — z niecierpliwością czekamy na kontakt z Tobą i sprawdzenie, w jaki sposób możemy zaspokoić Twoje potrzeby. Dziękujemy za uznanie Hydroinnov za swojego zaufanego partnera."
              : "At Hydroinnov, we value every inquiry and are committed to providing prompt, thoughtful responses to your questions and concerns. Whether you&apos;re seeking information about our innovative solutions, have specific requirements to discuss, or simply want to learn more about what we do, our team is here to assist you. Your message is important to us, and we strive to reply as quickly as possible. Feel free to reach out through the provided contact form, email, or phone—we look forward to connecting with you and exploring how we can support your needs. Thank you for considering Hydroinnov as your trusted partner."}
          </p>
          <div className="flex flex-col mt-3">
            <span className="font-medium text-black opacity-90 mb-1">
              {lang === "polish" ? "Adres pocztowy:" : "Mailing Address:"}
            </span>
            <span className="font-medium text-black opacity-90 text-sm">
              HYDRO INNOV sp. z o.o.
            </span>
            <span className="font-medium text-black opacity-90 text-sm">
              Ul. Szlak 77/222
            </span>
            <span className="font-medium text-black opacity-90 text-sm">
              31-153 KRAKÓW
            </span>
            <span className="font-medium text-black opacity-90 text-sm">
              {lang === "polish" ? "POLSKA" : "POLAND"}
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
