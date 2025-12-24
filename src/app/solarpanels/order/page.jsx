"use client";
import React, { useEffect, useState } from "react";
import { toast } from "sonner"; // Importing Sonner for toast notifications
import Image from "next/image";
import { Loader, MapPin } from "lucide-react"; // Import the Lucide icon for the spinner
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { autocomplete } from "@/lib/google";
import debounce from "lodash.debounce";
import Footer from "@/app/components/Footer";

const Order = () => {
  const [homeAddress, setHomeAddress] = useState("");
  const [electricBill, setElectricBill] = useState("");
  const [productId, setProductId] = useState(); // Default product ID

  // State for user info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roofSize, setRoofSize] = useState(""); // New state for roof size

  // State for product data
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state for fetching products
  const [error, setError] = useState(""); // Error state
  const [isOrdering, setIsOrdering] = useState(false);

  const [step, setStep] = useState(1); // Step state to manage form steps (1: home details, 2: user info)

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
          }?${lang === 'polish'?'pagepolId':'pageId'}=2`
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

  const isFirstStepValid = homeAddress && electricBill && productId;
  const isSecondStepValid = firstName && lastName && email && phone && roofSize;

  // Handle the Next button click to move to the next step
  const handleNextClick = () => {
    if (step === 1) {
      setStep(2); // Move to the second step
    } else {
      handleOrder(); // Submit the order
    }
  };

  // Handle order submission to the API
  const handleOrder = async () => {
    const orderData = {
      productId,
      address: homeAddress,
      electricBill: parseInt(electricBill, 10), // Ensure it's an integer
      roofSize: parseInt(roofSize, 10), // Ensure it's an integer
      userFirstName: firstName,
      userLastName: lastName,
      userEmail: email,
      userPhone: phone,
      status: "pending",
    };

    setIsOrdering(true); // Start loading spinner

    try {
      const response = await fetch(`/api/users/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error("Order submission failed");
      }

      toast.success(
        lang === "polish"
          ? "Zamówienie zostało złożone pomyślnie!"
          : "Order submitted successfully!"
      ); // Success toast

      // Reset the form fields and go back to the first step after successful order
      setHomeAddress("");
      setElectricBill("");
      setProductId(1); // Reset product selection to default
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setRoofSize("");
      setStep(1); // Go back to the first step
    } catch (error) {
      toast.error(
        lang === "polish"
          ? `Błąd podczas składania zamówienia: ${error.message}`
          : `Error submitting the order: ${error.message}`
      ); // Error toast
    } finally {
      setIsOrdering(false); // Stop loading spinner
    }
  };

  return (
    <div className="h-screen flex flex-col justify-between">
      <div className="h-14 flex items-center sm:px-16 px-5 w-full bg-white">
        <Link href={"/"}>
          <abbr title={lang === "polish" ? "Strona główna" : "Home"}>
            <Image src={"/images/logo-b.png"} alt="" width={120} height={100} />
          </abbr>
        </Link>
      </div>
      <div className="flex max-md:flex-col md:justify-between gap-14 overflow-hidden h-full md:px-12">
        <div className="relative w-full h-full">
          <Image
            src={"/images/solar-panels-order-page.webp"}
            alt=""
            layout="fill"
            objectFit="cover"
            className="md:rounded-lg"
          />
        </div>
        <form className="md:w-[400px] h-full overflow-y-auto scrollbar-hidden flex flex-col gap-5 max-md:px-5">
          <h1 className="text-3xl font-semibold">
            {lang === "polish" ? "Zasilaj Wszystko" : "Power Everything"}
          </h1>
          <span className="text-sm font-medium opacity-80">
            {lang === "polish" ? "Wprowadź dane domu" : "Enter Home Details"}
          </span>

          {/* Step 1: Home Address and Electric Bill */}
          {step === 1 && (
            <>
              <div className="relative">
                <label htmlFor="" className="mt-5 space-y-1">
                  <span className="text-sm font-medium opacity-95">
                    {lang === "polish" ? "Adres domu" : "Home Address"}
                  </span>
                  <input
                    type="text"
                    className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                    value={homeAddress}
                    onClick={() => setIsOpen(true)}
                    onChange={(e) => handleInputChange(e.target.value)} // Update state
                  />
                </label>
                {isOpen && (
                  <div className="absolute top-[70px] left-0 w-full h-auto rounded-md border shadow flex flex-col bg-white z-10">
                    {addressLoading && (
                      <div className="flex items-center justify-center">
                        <Loader className="animate-spin mr-2 w-5 h-5" />
                      </div>
                    )}
                    {setAddressError && (
                      <div className="text-red-500 text-sm">{addressError}</div>
                    )}
                    {predictions?.length > 0 ? (
                      predictions?.map((prediction) => {
                        return (
                          <button
                            className="w-full rounded-md bg-white text-black py-1 hover:bg-[#F4F4F4] transition-colors duration-300 ease-in-out flex items-center gap-3 px-2 border-b text-sm font-medium"
                            onClick={() => handleSelect(prediction.description)}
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

              <label htmlFor="" className="mt-5 space-y-1">
                <div className="flex flex-col">
                  <span className="text-sm font-medium opacity-95">
                    {lang === "polish"
                      ? "Średni rachunek za prąd"
                      : "Average Electric Bill"}
                  </span>
                  <span className="text-[13px] font-medium opacity-80">
                    {lang === "polish"
                      ? "Wymagany jeden rachunek za prąd"
                      : "One electric bill required"}
                  </span>
                </div>
                <input
                  type="text"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={electricBill}
                  onChange={(e) => setElectricBill(e.target.value)} // Update state
                />
              </label>

              <h1 className="text-xl font-semibold opacity-95 mt-20">
                {lang === "polish" ? "Wybierz produkt" : "Choose a Product"}
              </h1>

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
                      className={`flex flex-col rounded transition-all cursor-pointer gap-3 duration-300 ease-in-out border ${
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
                        <small className="text-[13px] font-medium opacity-80">
                          {product?.subTitle}
                        </small>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* Step 2: User Info */}
          {step === 2 && (
            <>
              <h1 className="text-xl font-semibold opacity-95 mt-20">
                {lang === "polish"
                  ? "Wprowadź swoje dane"
                  : "Enter Your Information"}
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
                <span className="text-sm font-medium opacity-95">Email</span>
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

              <label htmlFor="roofSize" className="mt-5 space-y-1">
                <span className="text-sm font-medium opacity-95">
                  {lang === "polish"
                    ? "Rozmiar dachu (w m²)"
                    : "Roof Size (in sq ft)"}
                </span>
                <input
                  type="text"
                  id="roofSize"
                  className="w-full h-10 bg-[#F4F4F4] pl-3 text-sm font-semibold opacity-60 focus-within:outline rounded outline-slate-300"
                  value={roofSize}
                  onChange={(e) => setRoofSize(e.target.value)}
                />
              </label>
            </>
          )}

          {/* Next/Order Button */}
          <button
            type="button"
            disabled={
              step === 1 ? !isFirstStepValid : !isSecondStepValid || isOrdering
            }
            onClick={handleNextClick}
            className="w-full min-h-10 rounded bg-blue-600 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed text-white mt-5"
          >
            {isOrdering ? (
              <div className="flex items-center justify-center">
                <Loader className="animate-spin mr-2 w-5 h-5" />
                {lang === "polish" ? "Składanie zamówienia..." : "Ordering..."}
              </div>
            ) : step === 1 ? (
              lang === "polish" ? (
                "Dalej"
              ) : (
                "Next"
              )
            ) : lang === "polish" ? (
              "Zamów"
            ) : (
              "Order"
            )}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Order;
