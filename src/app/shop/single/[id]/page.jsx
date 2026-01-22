/* eslint-disable react/no-unescaped-entities */
// components/ProductPage.jsx
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import Header from "@/app/components/Header";

export default function ProductPage() {
  const [product, setProduct] = useState(null);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id;
  const sectionId = searchParams.get("section");

  const [index, setIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("gold");

  useEffect(() => {
    fetch('/data/product.json')
      .then(res => res.json())
      .then(data => {
        // Find the section based on sectionId (first letter matches category)
        let section;
        if (sectionId === "bs") {
          section = data.find(sec => sec.title === "Best Sellers");
        } else if (sectionId === "bg") {
          section = data.find(sec => sec.title === "Bags");
        } else if (sectionId === "dw") {
          section = data.find(sec => sec.title === "Drinkware");
        } else {
          // Fallback: search all sections
          for (const sec of data) {
            const foundProduct = sec.items.find(item => item.id === id);
            if (foundProduct) {
              section = sec;
              break;
            }
          }
        }

        // Find the product
        if (section) {
          const foundProduct = section.items.find(item => item.id === id);
          setProduct(foundProduct);

          // Get recommended products (other items from same section)
          const recommended = section.items
            .filter(item => item.id !== id)
            .slice(0, 4);
          setRecommendedProducts(recommended);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id, sectionId]);

  // Autoplay slider for product images
  useEffect(() => {
    if (!product?.imageArray) return;
    
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % product.imageArray.length);
    }, 5000);
    return () => clearInterval(t);
  }, [product?.imageArray]);

  function prev() {
    if (!product?.imageArray) return;
    setIndex((i) => (i - 1 + product.imageArray.length) % product.imageArray.length);
  }

  function next() {
    if (!product?.imageArray) return;
    setIndex((i) => (i + 1) % product.imageArray.length);
  }

  if (loading) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex justify-center items-center h-64">
          <p className="text-lg">Loading product details...</p>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-12">
        <Header/>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link 
            href="/shop" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const images = product.imageArray || [];

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12">
         <Header/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image + thumbnails */}
        <div>
          <div className="relative bg-[#f7f7f7] rounded-sm overflow-hidden">
            {/* Big image container */}
            <div className="relative w-full aspect-[4/3] flex items-center justify-center">
              {images.length > 0 ? (
                <Image
                  src={images[index]}
                  alt={`${product.title} - Image ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                  priority
                  unoptimized={true}
                />
              ) : (
                <div className="text-gray-400">No image available</div>
              )}
            </div>

            {/* Left/Right arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full p-2 shadow cursor-pointer"
                >
                  ‹
                </button>
                <button
                  onClick={next}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full p-2 shadow cursor-pointer"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="mt-6 flex gap-4">
              {images.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  onClick={() => setIndex(i)}
                  className={`relative w-20 h-20 rounded-sm overflow-hidden bg-[#f3f3f3] flex items-center justify-center border ${
                    i === index ? "border-black" : "border-transparent"
                  } cursor-pointer`}
                  aria-label={`Show image ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${product.title} thumbnail ${i + 1}`}
                    fill
                    className="object-contain"
                    sizes="80px"
                    unoptimized={true}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product info */}
        <aside className="space-y-4">
          <h1 className="text-2xl lg:text-3xl font-bold">{product.title}</h1>
          <p className="text-lg font-semibold mt-1">{product.price}</p>

          {/* Colors - Only show if product is not out of stock */}
          {product.badge !== "Out Of Stock" && (
            <div>
              <div className="text-sm font-medium mb-2">Color</div>
              <div className="flex items-center gap-3">
                {[
                  { id: "gold", color: "bg-amber-400" },
                  { id: "black", color: "bg-black" },
                  { id: "blue", color: "bg-blue-600" },
                  { id: "silver", color: "bg-slate-400" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c.id)}
                    className={`w-6 h-6 rounded-full border ${
                      selectedColor === c.id ? "ring-2 ring-black" : "opacity-90"
                    } cursor-pointer ${c.color}`}
                    title={c.id}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity - Only show if product is not out of stock */}
          {product.badge !== "Out Of Stock" && (
            <div>
              <div className="text-sm font-medium mb-2">Quantity</div>
              <div className="inline-flex items-center border rounded-md overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 cursor-pointer bg-white"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <div className="px-4 py-2 min-w-[48px] text-center">{quantity}</div>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 cursor-pointer bg-white"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Add to cart or Out of Stock message */}
          <div>
            {product.badge === "Out Of Stock" ? (
              <button
                className="w-full bg-gray-400 text-white font-medium py-3 rounded-md cursor-not-allowed"
                disabled
              >
                Out of Stock
              </button>
            ) : (
              <>
                <button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-md cursor-pointer"
                  onClick={() => alert(`Added ${quantity} × ${product.title} to cart`)}
                >
                  Add to Cart
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  Pay on orders over $50. <Link href="#" className="underline">Learn more</Link>
                </p>
              </>
            )}
          </div>

          {/* Description */}
          <div className="text-sm">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700 mb-3">
              Premium Tesla merchandise designed with innovation and quality in mind.
            </p>
            <p className="text-gray-700">
              Crafted with attention to detail, this product embodies Tesla's commitment to
              excellence and sustainability, offering both style and functionality.
            </p>
            <ul className="list-disc list-inside mt-3 text-gray-700">
              <li>High-quality materials and construction</li>
              <li>Officially licensed Tesla product</li>
              <li>Designed for durability and performance</li>
              <li>Perfect for daily use or as a collector's item</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Recommended products */}
      {recommendedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold mb-6">Recommended Products</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((r) => (
              <div key={r.id} className="bg-[#f7f7f7] p-4 rounded-sm">
                <Link href={`/shop/single/${r.id}?section=${sectionId}`} className="block">
                  <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                    {r.imageArray?.[0] ? (
                      <Image 
                        src={r.imageArray[0]} 
                        alt={r.title} 
                        fill 
                        className="object-contain"
                        unoptimized={true}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No image
                      </div>
                    )}
                  </div>
                  <h3 className="text-sm font-medium mt-3">{r.title}</h3>
                  <p className="text-sm font-semibold mt-2">{r.price}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}