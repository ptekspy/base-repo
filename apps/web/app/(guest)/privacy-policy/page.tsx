import { privacyPolicy } from "@stratum-index/utils/site/legal";

import { LegalDocumentView } from "../_components/legal-document";

export default function PrivacyPolicyPage() {
  return <LegalDocumentView document={privacyPolicy} />;
}
