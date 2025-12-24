import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SubFirstSection from "../solarTenthSectionPol/SubFirstSection";
import SubSecondSection from "../solarTenthSectionPol/SubSecondSection";
import SubThirdSection from "../solarTenthSectionPol/SubThirdSection";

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
        </CardContent>
      </Card>
    </div>
  );
}
