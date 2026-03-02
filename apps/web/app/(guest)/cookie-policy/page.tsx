import { cookiePolicy } from "@stratum-index/utils/site/legal";

import { LegalDocumentView } from "../_components/legal-document";

export default function CookiePolicyPage() {
  return <LegalDocumentView document={cookiePolicy} />;
}
