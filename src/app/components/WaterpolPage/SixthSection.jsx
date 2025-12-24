"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FirstSection from "../watersixthSectionPol/FirstSection";
import SecondSection from "../watersixthSectionPol/SecondSection";
import ThirdSection from "../watersixthSectionPol/ThirdSection";
import FourthSection from "../watersixthSectionPol/FourthSection";
import FifthSection from "../watersixthSectionPol/FifthSection";
import SixthSec from "../watersixthSectionPol/SixthSec";

const SixthSection = () => {
  return (
    <>
      <div className="p-5">
        <Card>
          <CardHeader>
            <CardTitle>Section 6 content</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {/* title & des 1 */}
            <FirstSection />
            {/* title & des 2 */}
            <SecondSection />
            {/* title & des 3 */}
            <ThirdSection />
            {/* title & des 4 */}
            <FourthSection />
            <FifthSection />
            <SixthSec />
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SixthSection;
