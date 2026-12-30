import { Legal } from "@/components/legal";
import { meta } from "@/lib/seo";

export const metadata = meta("Terms and conditions | Morocco Privilege", "Terms and conditions for Morocco Privilege airport services.", "/terms-and-conditions/");

export default function Page() {
  return <Legal doc="terms-and-conditions" title="Terms and conditions" />;
}
