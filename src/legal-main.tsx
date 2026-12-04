import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AccessibilityStatement, PrivacyPolicy, TermsOfUse } from "./legal/pages";

const pages = { privacy: PrivacyPolicy, terms: TermsOfUse, accessibility: AccessibilityStatement };
const Page = pages[(document.body.dataset.page as keyof typeof pages) ?? "privacy"] ?? PrivacyPolicy;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
