import Link from "next/link";
import React from "react";

const BlackFooter = () => {
  return (
    <div className="w-full h-20 inline-flex items-center justify-center sm:gap-5 gap-2 text-white bg-black">
      <span className="text-xs font-semibold opacity-90">
        HydroInnov © 2025
      </span>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/legal"}>Privacy & Legal</Link>
      </button>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/contact"}>Contact</Link>
      </button>
      <button className="text-xs font-semibold opacity-90">
        <Link href={"/location"}>Locations</Link>
      </button>
    </div>
  );
};

export default BlackFooter;
