import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import SubFirstSection from "../solarfourthSectionPol/SubFirstSection";
import SubSecondSection from "../solarfourthSectionPol/SubSecondSection";
import SubThirdSection from "../solarfourthSectionPol/SubThirdSection";
import SubFourthSection from "../solarfourthSectionPol/SubFourthSection";

const FourthSection = () => {
  return (
    <>
      <div className="p-5">
        <Card>
          <CardHeader>
            <CardTitle>Sec 4 content</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-10">
            {/* Sub sec 1 */}
            <SubFirstSection />
            {/* Sub sec 2 */}
            <SubSecondSection />
            {/* Sub sec 3 */}
            <SubThirdSection />
            {/* Sub sec 4 */}
            <SubFourthSection/>
          </CardContent>
        </Card>
      </div>
      <div></div>
    </>
  );
};

export default FourthSection;
