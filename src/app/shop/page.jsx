'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";

// Shop page component mimicking the Tesla "Lifestyle" layout from the screenshot.
// Drop this file into your pages or app route (e.g. pages/shop.jsx or app/shop/page.jsx).
// Place image files into /public/images/ and make sure names match the `img` / `imgHover` values.

export default function Shop() {
  const [products, setProducts] = useState([]) 
  console.log("🚀 ~ Shop ~ products:", products)

  useEffect(()=>{
    fetch('/data/product.json')
    .then(res => res.json())
    .then(data => {
        console.log("🚀 ~ Shop ~ data:", data)
        return setProducts(data);
    })
  },[])

  return (
    <div>
        <Header/>
        <main className="max-w-[1200px] mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Lifestyle</h1>

      {products.map((section) => {
          console.log("🚀 ~ Shop ~ section:", section)
          return (
            <section key={section.title} className="mb-12">
            <h2 className="text-lg font-medium mb-6">{section.title}</h2>
  
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {section?.items?.map((item) => (
                <div key={item.id}>
                  <Link href="/hvac/order" className="block">
                    <div className="relative bg-[#f7f7f7] aspect-[4/3] rounded-sm overflow-hidden flex items-center justify-center">
                      <Image
                        src={item?.imageArray?.[0]}
                        alt={item.title}
                        width={480}
                        height={360}
                        className="object-contain w-full h-full"
                      />
  
                      {/* Badge */}
                      {item.badge && (
                        <div className="absolute left-3 top-3 bg-[#4b5563] text-white text-xs px-3 py-1 rounded-sm max-w-[80%]">
                          {item.badge}
                        </div>
                      )}
                    </div>
  
                    <div className="mt-3">
                      <h3 className="text-sm font-semibold text-black">
                        {item.title}
                      </h3>
                      <p className="text-sm font-bold mt-2">{item.price}</p>
                    </div>
                  </Link>
  
                  <div className="mt-2">
                    <Link href={`/shop/single/${item.id}?section=${section.id}`} className="cursor-pointer text-sm font-medium text-black opacity-80 underline">
                      Order Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
          );
      })}
    </main>
    </div>
  );
}
