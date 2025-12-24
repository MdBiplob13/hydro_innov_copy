import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SubFirstSection from "../hvacTenthSectionPol/SubFirstSection";
import SubSecondSection from "../hvacTenthSectionPol/SubSecondSection";
import SubThirdSection from "../hvacTenthSectionPol/SubThirdSection";
import SubFourthSection from "../hvacTenthSectionPol/SubFourthSection";
import SubFifthSection from "../hvacTenthSectionPol/SubFifthSection";

export default function TenthSection() {
  return (
    <div className="p-5">
      <Card>
        <CardHeader>
          <CardTitle>Section 10 Content</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          {/* Sub sec 1 */}
          <SubFirstSection />
          {/* Sub sec 2 */}
          <SubSecondSection />
          {/* Sub sec 3 */}
          <SubThirdSection />
          <SubFourthSection />
          <SubFifthSection />
        </CardContent>
      </Card>
    </div>
  );
}
