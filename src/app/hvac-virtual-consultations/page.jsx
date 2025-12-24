"use client";
import NavBarVirtual from "@/app/components/NavBarVirtual";
import { Skeleton } from "@/components/ui/skeleton";
import { autocomplete } from "@/lib/google";
import debounce from "lodash.debounce";
import { ChevronLeft, CircleAlert, Loader, MapPin, Search } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { toast } from "sonner";

const Page = () => {
  const [homeAddress, setHomeAddress] = useState("");
  const [productId, setProductId] = useState(); // Default product ID

  const [question1, setQuestion1] = useState(null);
  const [question2, setQuestion2] = useState(null);

  // State for user info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // State for product data
  const [products, setProducts] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true); // Loading state for fetching products
  const [error, setError] = useState(""); // Error state

  // address auto complete
  const [predictions, setPredictions] = useState([]);
  const [addressLoading, setAddressLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [addressError, setAddressError] = useState("");

  const debouncePrediction = debounce(async (query) => {
    if (!query) return;
    setAddressLoading(true);
    try {
      const predictionData = await autocomplete(query);
      setPredictions(predictionData ?? []);
    } catch (err) {
      setAddressError("Failed to fetch predictions");
      console.error(err);
    } finally {
      setAddressLoading(false);
    }
  }, 300);

  const handleInputChange = (value) => {
    setHomeAddress(value);
    debouncePrediction(value); // Call debounced function
  };

  const handleSelect = (description) => {
    setHomeAddress(description); // Update the input with the selected description
    setIsOpen(false); // Close the floating modal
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
  

  const fetchProductData = async () => {
      if (!lang) return; // Do not fetch if lang is not set yet
  
      setLoading(true); // Set loading true before fetching
      try {
        const response = await fetch(
          `/api/dashboard/${
            lang === "polish" ? "productpol" : "product"
          }?${lang === 'polish'?'pagepolId':'pageId'}=3`
        );
  
        if (!response.ok) {
          throw new Error("Failed to fetch product data");
        }
  
        const data = await response.json();
  
        if (data.status === "Success" && Array.isArray(data.data)) {
          setProducts(data.data); // Set products if response is valid
        } else {
          setError("Failed to load products");
        }
      } catch (error) {
        setError(error.message); // Handle error
      } finally {
        setLoading(false); // Set loading false after fetching
      }
    };
  
    // Fetch product data when the component mounts or when lang changes
    useEffect(() => {
      fetchProductData();
    }, [lang]); // Add lang as a dependency

  const [step, setStep] = useState(1); // Step state to manage form steps (1: home details, 2: user info)
  const isFirstStepValid = homeAddress && productId;
  const isSecondStepValid = question1 === "yes" && question2 === "no";
  const isThirdStepValid = firstName && lastName && email && phone;

  // Handle the Next button click to move to the next step
  const handleNextClick = () => {
    if (step === 1) {
      setStep(2); // Move to Step 2
    } else if (step === 2) {
      setStep(3); // Move to Step 3
    } else {
      handleOrder(); // Submit the order in Step 3
    }
  };

  const handleOrder = async () => {
    const orderData = {
      productId,
      address: homeAddress,
      userFirstName: firstName,
      userLastName: lastName,
      userEmail: email,
      userPhone: phone,
      active: "pending",
    };

    setIsSubmitting(true); // Start loading spinner

    try {
      const response = await fetch(`/api/users/consultation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) {
        toast.error(
          lang === "polish"
            ? "Błąd podczas składania zamówienia"
            : "Order submission failed"
        );
      }
      toast.success(
        lang === "polish"
          ? "Zamówienie zostało złożone pomyślnie!"
          : "Order submitted successfully!"
      );

      // Reset the form fields and go back to the first step after successful order
      setHomeAddress("");
      setProductId(); // Reset product selection to default
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setStep(1); // Go back to the first step
    } catch (error) {
      toast.error(
        lang === "polish"
          ? `Błąd podczas składania zamówienia: ${error.message}`
          : `Error submitting the order: ${error.message}`
      ); // Error toast
    } finally {
      setIsSubmitting(false); // Stop loading spinner
    }
  };

  return (
    <div className="h-screen flex flex-col justify-between">
      <NavBarVirtual />
      <div className="flex max-md:flex-col md:justify-between gap-14 overflow-hidden h-full md:px-12">
        <div className="relative w-full h-full">
          <Image
            src={"/images/solar-panels-consultation.webp"}
            alt="solar-panel-consultation"
            layout="fill"
            objectFit="cover"
            className="md:rounded-lg"
          />
        </div>

        <div className="md:w-[400px] h-auto flex flex-col overflow-y-auto scrollbar-hidden gap-5 max-md:px-5">
          {step === 1 && (
            <div className="flex flex-col">
              <div className="flex flex-col gap-8">
                <span className="text-2xl font-bold opacity-95">
                  {lang === "polish"
                    ? "Konsultacja Wirtualna"
                    : "Virtual Consultation"}
                </span>
                <small className="font-medium opacity-80">
                  {lang === "polish"
                    ? "Doradcy HydroInnov mogą przeprowadzić Cię przez nasze produkty energetyczne, oferty finansowania, kwalifikowalność do lokalnych zachęt i odpowiedzieć na wszelkie pytania."
                    : "HydroInnov Advisors can walk you through our energy products, financing quotes, eligibility for local incentives and answer any questions you may have."}
                </small>
                <small className="font-medium opacity-80">
                  {lang === "polish"
                    ? "Umów 15-30 minutową konsultację online z doradcą HydroInnov"
                    : "Schedule a 15-30 minute online consultation with a HydroInnov Advisor"}
                </small>

                <div className="relative">
                  <div className="w-full bg-[#F4F4F4] h-10 flex items-center gap-2 px-3 rounded focus-within:border">
                    <Search />
                    <input
                      type="text"
                      className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-black placeholder:opacity-70 opacity-90"
                      placeholder={
                        lang === "polish" ? "Wprowadź adres" : "Enter Address"
                      }
                      value={homeAddress}
                      onClick={() => setIsOpen(true)}
                      onChange={(e) => handleInputChange(e.target.value)} // Update state
                    />
                  </div>
                  {isOpen && (
                    <div className="absolute top-[40px] left-0 w-full h-auto rounded-md border shadow flex flex-col bg-white z-10">
                      {addressLoading && (
                        <div className="flex items-center justify-center">
                          <Loader className="animate-spin mr-2 w-5 h-5" />
                        </div>
                      )}
                      {setAddressError && (
                        <div className="text-red-500 text-sm">
                          {addressError}
                        </div>
                      )}
                      {predictions?.length > 0 ? (
                        predictions?.map((prediction) => {
                          return (
                            <button
                              className="w-full rounded-md bg-white text-black py-1 hover:bg-[#F4F4F4] transition-colors duration-300 ease-in-out flex items-center gap-3 px-2 border-b text-sm font-medium"
                              onClick={() =>
                                handleSelect(prediction.description)
                              }
                              key={prediction?.place_id}
                            >
                              <MapPin size={20} className="min-w-fit" />
                              {prediction?.description}
                            </button>
                          );
                        })
                      ) : (
                        <div className="text-sm font-medium text-center">
                          {lang === "polish"
                            ? "Brak wyników"
                            : "No results found"}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-10">
                <span className="text-xl font-semibold opacity-90">
                  {lang === "polish"
                    ? "Wybierz zainteresowanie produktem"
                    : "Select Product Interest"}
                </span>
                <div className="w-full flex flex-col gap-y-6 mt-8">
                  {loading ? (
                    // Show loader when data is loading
                    <div className="flex flex-col gap-3">
                      <Skeleton className="w-full h-[200px]" />
                      <Skeleton className="w-full h-[200px]" />
                      <Skeleton className="w-full h-[200px]" />
                    </div>
                  ) : error ? (
                    <p className="text-red-500">
                      {lang === "polish" ? "Błąd: " : "Error: "} {error}
                    </p> // Show error if fetch failed
                  ) : (
                    products.map((product, i) => (
                      <div
                        key={product.id}
                        className={`flex flex-col rounded transition-all gap-3 duration-300 ease-in-out border ${
                          productId === product.id && "border-blue-600"
                        }`}
                        onClick={() => setProductId(product.id)} // Set product ID to 1
                      >
                        <div className="w-full">
                          <Image
                            src={product.photo}
                            alt=""
                            width={400}
                            height={130}
                            className="max-w-full w-full max-h-[130px] h-full object-cover"
                          />
                        </div>
                        <div className="px-4 pb-4">
                          <h1 className="text-[13px] font-semibold opacity-90">
                            {product?.title}
                          </h1>
                          <span className="text-[13px] font-medium opacity-80">
                            {product?.subTitle}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-3">
              <button
                className="text-sm font-medium opacity-80 flex items-center"
                onClick={() => setStep(1)}
              >
                <ChevronLeft size={18} />
                {lang === "polish" ? "Wróć" : "Back"}
              </button>
              <div className="flex flex-col gap-14">
                <div className="flex flex-col gap-4">
                  <h1 className="font-semibold opacity-90">
                    {lang === "polish"
                      ? "Czy jesteś właścicielem i mieszkasz już w swoim domu?"
                      : "Do you own and already live in your home?"}
                  </h1>
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => setQuestion1("yes")}
                      className={`h-10 w-full ${
                        question1 === "yes" && "border-blue-500 font-medium"
                      } border text-sm opacity-80 text-start pl-3 rounded`}
                    >
                      {lang === "polish" ? "Tak" : "Yes"}
                    </button>
                    <button
                      onClick={() => setQuestion1("no")}
                      className={`h-10 w-full ${
                        question1 === "no" && "border-blue-500 font-medium"
                      } border text-sm opacity-80 text-start pl-3 rounded`}
                    >
                      {lang === "polish" ? "Nie" : "No"}
                    </button>
                  </div>
                  {question1 === "no" && (
                    <div className="flex gap-3">
                      <CircleAlert size={30} className="w-fit" />
                      <h1 className="text-[13px] font-semibold opacity-90">
                        {lang === "polish"
                          ? "Musisz być właścicielem domu i być podłączonym do dostawcy energii przed złożeniem zamówienia"
                          : "You must own your home and be connected to a utility provider before placing an order"}
                      </h1>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-5">
                  <h1 className="font-semibold opacity-90">
                    {lang === "polish"
                      ? "Czy złożyłeś już zamówienie na panele słoneczne lub Powerwall w Hydro Innov?"
                      : "Have you already placed a solar or Powerwall order with Hydro Innov?"}
                  </h1>
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => setQuestion2("yes")}
                      className={`h-10 w-full ${
                        question2 === "yes" && "border-blue-500 font-medium"
                      } border text-sm opacity-80 text-start pl-3 rounded`}
                    >
                      {lang === "polish" ? "Tak" : "Yes"}
                    </button>
                    <button
                      onClick={() => setQuestion2("no")}
                      className={`h-10 w-full ${
                        question2 === "no" && "border-blue-500 font-medium"
                      } border text-sm opacity-80 text-start pl-3 rounded`}
                    >
                      {lang === "polish" ? "Nie" : "No"}
                    </button>
                  </div>
                  {question2 === "yes" && (
                    <div className="flex gap-3">
                      <CircleAlert size={30} className="w-fit" />
                      <h1 className="text-[13px] font-semibold opacity-90">
                        {lang === "polish"
                          ? "Pytania dotyczące zamówień są obsługiwane przez doradców projektowych. Skontaktuj się ze swoim doradcą projektowym z konta Hydro Innov"
                          : "Questions about orders are handled by Project Advisors. Contact your Project Advisor from your Hydro Innov Account"}
                      </h1>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col">
              <button
                className="text-sm font-medium opacity-80 flex items-center"
                onClick={() => setStep(2)}
              >
                <ChevronLeft size={18} />
                {lang === "polish" ? "Wróć" : "Back"}
              </button>
              <h1 className="text-xl font-semibold opacity-95">
                {lang === "polish"
                  ? "Wprowadź dane kontaktowe"
                  : "Enter Contact Details"}
              </h1>
              <label htmlFor="firstName" className="mt-5 space-y-1">
                <span className="text-sm font-medium opacity-95">
                  {lang === "polish" ? "Imię" : "First Name"}
                </span>
                <input
                  type="text"
                  id="firstName"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </label>

              <label htmlFor="lastName" className="mt-5 space-y-1">
                <span className="text-sm font-medium opacity-95">
                  {lang === "polish" ? "Nazwisko" : "Last Name"}
                </span>
                <input
                  type="text"
                  id="lastName"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </label>

              <label htmlFor="email" className="mt-5 space-y-1">
                <span className="text-sm font-medium opacity-95">
                  {lang === "polish" ? "Adres e-mail" : "Email Address"}
                </span>
                <input
                  type="email"
                  id="email"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label htmlFor="phone" className="mt-5 space-y-1">
                <span className="text-sm font-medium opacity-95">
                  {lang === "polish" ? "Numer telefonu" : "Phone Number"}
                </span>
                <input
                  type="text"
                  id="phone"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>
          )}
          <button
            type="button"
            disabled={
              step === 1
                ? !isFirstStepValid
                : step === 2
                ? !isSecondStepValid
                : !isThirdStepValid || isSubmitting
            }
            onClick={handleNextClick}
            className="w-full min-h-10 rounded bg-blue-600 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed text-white mt-5"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <Loader className="animate-spin mr-2 w-5 h-5" />
                {lang === "polish" ? "Przesyłanie..." : "Submitting..."}
              </div>
            ) : step === 1 ? (
              lang === "polish" ? (
                "Dalej"
              ) : (
                "Next"
              )
            ) : step === 2 ? (
              lang === "polish" ? (
                "Dalej"
              ) : (
                "Next"
              )
            ) : lang === "polish" ? (
              "Zatwierdź"
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Page;
