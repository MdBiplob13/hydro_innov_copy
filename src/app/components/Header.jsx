"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Globe, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [productsOne, setProductsOne] = useState(false);
  const [productsTwo, setProductsTwo] = useState(false);
  const [productsThree, setProductsThree] = useState(false);
  const [productSpecify, setProductSpecify] = useState(null);
  const [productOneData, setProductOneData] = useState([]);
  const [productTwoData, setProductTwoData] = useState([]);
  const [productThreeData, setProductThreeData] = useState([]);
  const [isProductOneLoading, setIsProductOneLoading] = useState(false);
  const [isProductTwoLoading, setIsProductTwoLoading] = useState(false);
  const [isProductThreeLoading, setIsProductThreeLoading] = useState(false);
  const [error, setError] = useState();
  
  // product four data
  const [productFourData, setProductFourData] = useState([
    {
      id: "1",
      name: "Charging",
      namePoland: "Ładowanie",
      img:'/images/Mega-Menu-Shop-Charging.avif',
    },
    {
      id: "2",
      name: "Vehicle Accessories",
      namePoland: "Aksesoria samochodowe",
      img:'/images/Mega-Menu-Shop-Vehicle-Accessories.avif',
    },
    {
      id: "3",
      name: "Apparel",
      namePoland: "Odzież",
      img:'/images/Mega-Menu-Shop-Apparel.avif',
    },
    {
      id: "4",
      name: "Lifestyle",
      namePoland: "Lifestyle",
      img:'/images/Mega-Menu-Shop-Lifestyle.avif',
    },

  ]);

  // sidebar state
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("");
  console.log("🚀 ~ Header ~ lang:", lang)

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
    setIsProductOneLoading(true);
    try {
      const response = await fetch(
        `/api/dashboard/${lang === "polish" ? "productpol" : "product"}?${
          lang === "polish" ? "pagepolId" : "pageId"
        }=1`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch product data");
      }

      const data = await response.json();

      if (data.status === "Success" && Array.isArray(data.data)) {
        setProductOneData(data.data); // Set products if response is valid
      } else {
        setError("Failed to load products");
      }
    } catch (error) {
      setError(error.message); // Handle error
    } finally {
      setIsProductOneLoading(false); // Set loading false after fetching
    }
  };
  const fetchProductDataTwo = async () => {
    if (!lang) return; // Do not fetch if lang is not set yet
    setIsProductTwoLoading(true);
    try {
      const response = await fetch(
        `/api/dashboard/${lang === "polish" ? "productpol" : "product"}?${
          lang === "polish" ? "pagepolId" : "pageId"
        }=2`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch product data");
      }

      const data = await response.json();

      if (data.status === "Success" && Array.isArray(data.data)) {
        setProductTwoData(data.data); // Set products if response is valid
      } else {
        setError("Failed to load products");
      }
    } catch (error) {
      setError(error.message); // Handle error
    } finally {
      setIsProductTwoLoading(false); // Set loading false after fetching
    }
  };
  const fetchProductDataThree = async () => {
    if (!lang) return; // Do not fetch if lang is not set yet
    setIsProductThreeLoading(true);
    try {
      const response = await fetch(
        `/api/dashboard/${lang === "polish" ? "productpol" : "product"}?${
          lang === "polish" ? "pagepolId" : "pageId"
        }=3`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch product data");
      }

      const data = await response.json();

      if (data.status === "Success" && Array.isArray(data.data)) {
        setProductThreeData(data.data); // Set products if response is valid
      } else {
        setError("Failed to load products");
      }
    } catch (error) {
      setError(error.message); // Handle error
    } finally {
      setIsProductThreeLoading(false); // Set loading false after fetching
    }
  };

  // Fetch product data when the component mounts or when lang changes
  useEffect(() => {
    fetchProductData();
    fetchProductDataTwo();
    fetchProductDataThree();
  }, [lang]); // Add lang as a dependency

  const [logo, setLogo] = useState("/images/logo-w.png");
  const [isScrolled, setIsScrolled] = useState(false); // To handle scroll direction

  // Detect scroll position and handle showing and hiding the header
  useEffect(() => {
    const handleScroll = () => {
      // Add white background when scrolled down
      if (window.scrollY > 50) {
        setIsScrolled(true);
        setLogo("/images/logo-b.png");
      } else {
        setIsScrolled(false);
        setLogo("/images/logo-w.png");
      }
    };

    // Attach scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup scroll event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array so it runs once on component mount

  const [isHovered, setIsHovered] = useState(false);

  const [langOpen, setLangOpen] = useState(false);

  const handleLangEnglish = () => {
    localStorage.setItem("lang", "english");
    window.location.reload();
  };
  const handleLangPolish = () => {
    localStorage.setItem("lang", "polish");
    window.location.reload();
  };

  return (
    <header
      className={`${
        isScrolled ? "bg-white text-black shadow" : "bg-transparent text-white"
      } fixed top-0 h-14 w-screen flex items-center justify-between md:px-16 px-5 z-50 transition-all duration-300`}
    >
      <Link href={"/"}>
        <abbr title="Home">
          <Image src={logo} alt="Hydro-Innov-logo" width={140} height={100} />
        </abbr>
      </Link>
      <div className="flex items-center justify-center max-xl:hidden">
        <Link href={"/water"}>
          <button
            onMouseEnter={() => {
              setProductSpecify(1);
              setIsHovered(true);
              setLogo("/images/logo-b.png");
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              if (isScrolled === false) {
                setLogo("/images/logo-w.png");
              }
            }}
            className={`${isHovered ? "text-black" : ""} ${
              productsOne && "bg-slate-100"
            } px-4 py-1 rounded hover:bg-slate-100 text-sm font-medium transition-colors duration-300 ease-in-out`}
          >
            {lang === "polish" ? "Woda" : "Water"}
          </button>
        </Link>
        <Link href={"/solarpanels"}>
          <button
            onMouseEnter={() => {
              setProductSpecify(2);
              setIsHovered(true);
              setLogo("/images/logo-b.png");
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              if (isScrolled === false) {
                setLogo("/images/logo-w.png");
              }
            }}
            className={`${isHovered ? "text-black" : ""} ${
              productsTwo && "bg-slate-100"
            } px-4 py-1 rounded hover:bg-slate-100 text-sm font-medium transition-colors duration-300 ease-in-out`}
          >
            {lang === "polish" ? "Panele słoneczne" : "Solar Panels"}
          </button>
        </Link>
        <Link href={"/hvac"}>
          <button
            onMouseEnter={() => {
              setProductSpecify(3);
              setIsHovered(true);
              setLogo("/images/logo-b.png");
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              if (isScrolled === false) {
                setLogo("/images/logo-w.png");
              }
            }}
            className={`${isHovered ? "text-black" : ""} ${
              productsThree && "bg-slate-100"
            } px-4 py-1 rounded hover:bg-slate-100 text-sm font-medium transition-colors duration-300 ease-in-out`}
          >
            HVAC
          </button>
        </Link>
        
        {/* shop button */}
        <Link href={"/shop"}>
          <button
            onMouseEnter={() => {
              setProductSpecify(4);
              setIsHovered(true);
              setLogo("/images/logo-b.png");
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              if (isScrolled === false) {
                setLogo("/images/logo-w.png");
              }
            }}
            className={`${isHovered ? "text-black" : ""} ${
              productsThree && "bg-slate-100"
            } px-4 py-1 rounded hover:bg-slate-100 text-sm font-medium transition-colors duration-300 ease-in-out`}
          >
            Shop
          </button>
        </Link>
      </div>
      <div
        className={`absolute max-md:hidden left-0 right-0 top-0 w-full max-h-[650px] bg-white py-5 ${
          isHovered
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        } transition-all duration-500 ease-in-out -z-[1]`}
      >
        {isProductOneLoading ? (
          <div className="max-w-[1000px] mx-auto w-full h-full grid grid-cols-4 gap-10">
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
          </div>
        ) : (
          productSpecify === 1 && (
            <div
              onMouseEnter={() => {
                setIsHovered(true);
                setProductsOne(true);
                setLogo("/images/logo-b.png");
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setProductsOne(false);
                if (isScrolled === false) {
                  setLogo("/images/logo-w.png");
                }
              }}
              className={`${
                productSpecify === 1 ? "opacity-100" : "opacity-0"
              } transition-all duration-500 ease-in-out w-full h-full pt-20 grid grid-cols-4 max-xl:grid-cols-3 items-center gap-5 overflow-y-auto lg:max-w-[1000px] lg:mx-auto`}
            >
              {error ? (
                <div className="h-full flex items-center justify-center text-black">
                  {error}
                </div>
              ) : (
                productOneData?.map((data, i) => {
                  return (
                    <Link key={i} href={"/water/order"}>
                      <div className={`flex flex-col items-center gap-2`}>
                        <Image
                          src={data?.photo}
                          alt=""
                          width={120}
                          height={90}
                          className="rounded-md"
                          loading="eager"
                        />
                        <span className="text-nowrap text-lg font-medium text-black">
                          {data?.title}
                        </span>
                        <Link href={"/water/order"}>
                          <button className="text-sm font-medium text-black opacity-80 underline">
                            {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                          </button>
                        </Link>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )
        )}
        {isProductTwoLoading ? (
          <div className="max-w-[1000px] mx-auto w-full h-full grid grid-cols-4 gap-10 pt-5">
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
          </div>
        ) : (
          productSpecify === 2 && (
            <div
              onMouseEnter={() => {
                setIsHovered(true);
                setProductsTwo(true);
                setLogo("/images/logo-b.png");
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setProductsTwo(false);
                if (isScrolled === false) {
                  setLogo("/images/logo-w.png");
                }
              }}
              className={`transition-all duration-500 ease-in-out w-full h-full pt-20 grid grid-cols-4 max-xl:grid-cols-3 items-center gap-10 overflow-y-auto lg:max-w-[1000px] lg:mx-auto`}
            >
              {error ? (
                <div className="h-full flex items-center justify-center text-black">
                  {error}
                </div>
              ) : (
                productTwoData?.map((data, i) => {
                  return (
                    <Link key={i} href={"/solarpanels/order"}>
                      <div className={`flex flex-col items-center gap-2`}>
                        <Image
                          src={data?.photo}
                          alt=""
                          width={120}
                          height={90}
                          className="rounded-md"
                          loading="eager"
                        />
                        <span className="text-nowrap text-lg font-medium text-black">
                          {data?.title}
                        </span>
                        <Link href={"/solarpanels/order"}>
                          <button className="text-sm font-medium text-black opacity-80 underline">
                            {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                          </button>
                        </Link>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )
        )}
        {isProductThreeLoading ? (
          <div className="max-w-[1000px] mx-auto w-full h-full grid grid-cols-4 gap-10 pt-5">
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
          </div>
        ) : (
          productSpecify === 3 && (
            <div
              onMouseEnter={() => {
                setIsHovered(true);
                setProductsThree(true);
                setLogo("/images/logo-b.png");
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setProductsThree(false);
                if (isScrolled === false) {
                  setLogo("/images/logo-w.png");
                }
              }}
              className={`${
                productSpecify === 3 ? "opacity-100" : "opacity-0"
              } transition-all duration-500 ease-in-out w-full h-full pt-20 grid grid-cols-4 max-xl:grid-cols-3 items-center gap-10 overflow-y-auto lg:max-w-[1000px] lg:mx-auto`}
            >
              {error ? (
                <div className="h-full flex items-center justify-center text-black">
                  {error}
                </div>
              ) : (
                productThreeData?.map((data, i) => {
                  return (
                    <Link key={i} href={"/hvac/order"}>
                      <div className={`flex flex-col items-center gap-2`}>
                        <Image
                          src={data?.photo}
                          alt=""
                          width={120}
                          height={90}
                          className="rounded-md"
                          loading="eager"
                        />
                        <span className="text-nowrap text-lg font-medium text-black">
                          {data?.title}
                        </span>
                        <Link href={"/hvac/order"}>
                          <button className="text-sm font-medium text-black opacity-80 underline">
                            {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                          </button>
                        </Link>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )
        )}
        {isProductThreeLoading ? (
          <div className="max-w-[1000px] mx-auto w-full h-full grid grid-cols-4 gap-10 pt-5">
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
            <Skeleton className="w-[200px] h-[200px] rounded-md" />
          </div>
        ) : (
          productSpecify === 4 && (
            <div
              onMouseEnter={() => {
                setIsHovered(true);
                setProductsThree(true);
                setLogo("/images/logo-b.png");
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setProductsThree(false);
                if (isScrolled === false) {
                  setLogo("/images/logo-w.png");
                }
              }}
              className={`${
                productSpecify === 4 ? "opacity-100" : "opacity-0"
              } transition-all duration-500 ease-in-out w-full h-full pt-20 grid grid-cols-4 max-xl:grid-cols-3 items-center gap-10 overflow-y-auto lg:max-w-[1000px] lg:mx-auto`}
            >
              {error ? (
                <div className="h-full flex items-center justify-center text-black">
                  {error}
                </div>
              ) : (
                productFourData?.map((data, i) => {
                  return (
                    <Link key={i} href={"/shop"}>
                      <div className={`flex flex-col items-center gap-2`}>
                        <Image
                          src={data?.img}
                          alt=""
                          width={120}
                          height={90}
                          className="rounded-md"
                          loading="eager"
                        />
                        <span className="text-nowrap text-lg font-medium text-black">
                          {lang === "polish" ? data?.namePoland :data?.name}
                        </span>
                        <Link href={"/shop"}>
                          <button className="text-sm font-medium text-black opacity-80 underline">
                            {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                          </button>
                        </Link>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )
        )}
      </div>
      <div className="max-xl:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Globe />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={handleLangEnglish}
              disabled={lang === "english"}
            >
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold">United States</span>
                <span className="text-xs font-medium opacity-80">English</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleLangPolish}
              disabled={lang === "polish"}
            >
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold">Poland</span>
                <span className="text-xs font-medium opacity-80">Polish</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="text-sm font-semibold text-black bg-slate-100 backdrop-blur px-3 py-1 rounded xl:hidden"
      >
        Menu
      </button>
      {isOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-white text-black p-5 flex flex-col gap-10 xl:hidden overflow-y-auto">
          <div className="flex items-center justify-between">
            {productSpecify && (
              <button
                onClick={() => setProductSpecify(null)}
                className="w-full"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            {productSpecify === 1 && (
              <span className="text-nowrap">
                {lang === "polish" ? "Woda" : "Water"}
              </span>
            )}
            {productSpecify === 2 && (
              <span className="text-nowrap">
                {lang === "polish" ? "Panele słoneczne" : "Solar Panels"}
              </span>
            )}
            {productSpecify === 3 && <span className="text-nowrap">HVAC</span>}
            <div className="w-full flex items-center justify-end">
              <button onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="w-full grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 xl:hidden">
            {productSpecify === 1 &&
              productOneData?.map((data, i) => {
                return (
                  <Link key={i} href={"/water/order"}>
                    <div className={`flex flex-col items-center gap-2`}>
                      <Image
                        src={data?.photo}
                        alt=""
                        width={170}
                        height={105}
                        className="rounded-md"
                      />
                      <span className="text-nowrap text-lg font-medium">
                        {data?.title}
                      </span>
                      <Link href={"/water/order"}>
                        <button className="text-sm font-medium text-black opacity-80 underline">
                          {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                        </button>
                      </Link>
                    </div>
                  </Link>
                );
              })}
            {productSpecify === 2 &&
              productTwoData?.map((data, i) => {
                return (
                  <Link key={i} href={"/solarpanels/order"}>
                    <div className={`flex flex-col items-center gap-2`}>
                      <Image
                        src={data?.photo}
                        alt=""
                        width={170}
                        height={105}
                        className="rounded-md"
                      />
                      <span className="text-nowrap text-lg font-medium">
                        {data?.title}
                      </span>
                      <Link href={"/solarpanels/order"}>
                        <button className="text-sm font-medium text-black opacity-80 underline">
                          {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                        </button>
                      </Link>
                    </div>
                  </Link>
                );
              })}
            {productSpecify === 3 &&
              productThreeData?.map((data, i) => {
                return (
                  <Link key={i} href={"/hvac/order"}>
                    <div className={`flex flex-col items-center gap-2`}>
                      <Image
                        src={data?.photo}
                        alt=""
                        width={170}
                        height={105}
                        className="rounded-md"
                      />
                      <span className="text-nowrap text-lg font-medium">
                        {data?.title}
                      </span>
                      <Link href={"/hvac/order"}>
                        <button className="text-sm font-medium text-black opacity-80 underline">
                          {lang === "polish" ? "Zamów Teraz" : "Order Now"}
                        </button>
                      </Link>
                    </div>
                  </Link>
                );
              })}
          </div>
          <div className="flex flex-col gap-5">
            <button
              className="w-full flex items-center justify-between font-medium"
              onClick={() => setProductSpecify(1)}
            >
              {lang === "polish" ? "Woda" : "Water"} <ChevronRight size={18} />
            </button>
            <button
              onClick={() => setProductSpecify(2)}
              className="w-full flex items-center justify-between font-medium"
            >
              {lang === "polish" ? "Panele słoneczne" : "Solar Panels"}{" "}
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => setProductSpecify(3)}
              className="w-full flex items-center justify-between font-medium"
            >
              HVAC <ChevronRight size={18} />
            </button>
            <div className="flex flex-col gap-5 items-start">
              <div
                className="flex gap-3"
                onClick={() => setLangOpen(!langOpen)}
              >
                <button>
                  <Globe />
                </button>
                {lang === "polish" ? (
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-semibold">Poland</span>
                    <span className="text-xs font-medium opacity-80">
                      Polish
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-semibold">United States</span>
                    <span className="text-xs font-medium opacity-80">
                      English
                    </span>
                  </div>
                )}
              </div>
              {langOpen && (
                <div className="flex flex-col gap-2 ml-9">
                  <div
                    className={`flex flex-col items-start p-2 rounded-md ${
                      lang === "polish" ? "" : "bg-slate-200"
                    }`}
                    onClick={handleLangEnglish}
                  >
                    <span className="text-sm font-semibold">United States</span>
                    <span className="text-xs font-medium opacity-80">
                      English
                    </span>
                  </div>
                  <div
                    className={`flex flex-col items-start p-2 rounded-md ${
                      lang === "polish" ? "bg-slate-200" : ""
                    }`}
                    onClick={handleLangPolish}
                  >
                    <span className="text-sm font-semibold">Poland</span>
                    <span className="text-xs font-medium opacity-80">
                      Polish
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
