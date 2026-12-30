import { Legal } from "@/components/legal";
import { meta } from "@/lib/seo";

export const metadata = meta("Privacy policy | Morocco Privilege", "Privacy policy for Morocco Privilege airport services.", "/privacy-policy/");

export default function Page() {
  return <Legal doc="privacy-policy" title="Privacy policy" />;
}
