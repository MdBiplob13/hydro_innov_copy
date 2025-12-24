"use client";

import EigthSection from "@/app/components/HvacPagePol/EigthSection";
import NinethSection from "@/app/components/HvacPagePol/NinethSection";
import TenthSection from "@/app/components/HvacPagePol/TenthSection";
import FifthSection from "@/app/components/HvacPagePol/FifthSection";
import SixthSection from "@/app/components/HvacPagePol/SixthSection";
import FourthSection from "@/app/components/HvacPagePol/FourthSection";
import ThirdSection from "@/app/components/HvacPagePol/ThirdSection";
import SecondSection from "@/app/components/HvacPagePol/SecondSection";
import FirstSection from "@/app/components/HvacPagePol/FirstSection";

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
