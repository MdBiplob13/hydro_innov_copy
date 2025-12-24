import React from "react";
import { PropagateLoader } from "react-spinners";

const ThirdSec = ({ data }) => {
  if (!data) {
    return (
      <div className="flex items-center justify-center">
        <PropagateLoader />
      </div>
    );
  }
  return (
    <div className="flex sm:justify-center bg-black max-lg:px-5">
      <div className="flex max-sm:flex-col justify-center max-w-6xl mx-auto my-20 sm:gap-x-32 gap-10 max-sm:px-5">
        <div className="w-full space-y-2">
          <h1 className="sm:text-2xl text-lg font-bold text-white">
            {data.titleone}
          </h1>
          <p className="text-sm font-medium opacity-90 text-white">
            {data.subtitleone}
          </p>
        </div>
        <div className="w-full space-y-2">
          <h1 className="sm:text-2xl text-lg font-bold text-white">
            {data.titletwo}
          </h1>
          <p className="text-sm font-medium opacity-90 text-white">
            {data.subtitletwo}
          </p>
        </div>
        <div className="w-full space-y-2">
          <h1 className="sm:text-2xl text-lg font-bold text-white">
            {data.titlthree}
          </h1>
          <p className="text-sm font-medium opacity-90 text-white">
            {data.subtitlthree}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThirdSec;
