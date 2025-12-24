"use client";

import EigthSection from "@/app/components/WaterpolPage/EigthSection";
import FifthSection from "@/app/components/WaterpolPage/FifthSection";
import FirstSection from "@/app/components/WaterpolPage/FirstSection";
import FourthSection from "@/app/components/WaterpolPage/FourthSection";
import NinethSection from "@/app/components/WaterpolPage/NinethSection";
import SecondSection from "@/app/components/WaterpolPage/SecondSection";
import SeventhSection from "@/app/components/WaterpolPage/SeventhSection";
import SixthSection from "@/app/components/WaterpolPage/SixthSection";
import TenthSection from "@/app/components/WaterpolPage/TenthSection";
import ThirdSection from "@/app/components/WaterpolPage/ThirdSection";


const page = () => {
  return (
    <>
      {/* sec 1 */}
      <FirstSection />

      {/* sec 2 */}
      <SecondSection />

      {/* sec 3 */}
      <ThirdSection />

      {/* sec 4 */}
      <FourthSection />

      {/* sec 5 */}
      <FifthSection />

      {/* sec 6 */}
      <SixthSection />

      {/* sec 7 */}
      <SeventhSection />

      {/* sec 8 */}
      <EigthSection />

      {/* sec 9 */}
      <NinethSection />

      {/* sec 10 */}
      <TenthSection />
      
    </>
  );
};

export default page;
