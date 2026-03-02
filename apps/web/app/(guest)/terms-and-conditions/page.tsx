import { termsAndConditions } from "@stratum-index/utils/site/legal";

import { LegalDocumentView } from "../_components/legal-document";

export default function TermsAndConditionsPage() {
  return <LegalDocumentView document={termsAndConditions} />;
}
