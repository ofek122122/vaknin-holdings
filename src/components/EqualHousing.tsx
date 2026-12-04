/** Equal Housing Opportunity mark + statement (Fair Housing Act advertising practice). */
export function EqualHousingLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Equal Housing Opportunity">
      <path d="M32 6 L4 28 h8 v30 h40 V28 h8 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="miter" />
      <rect x="20" y="31" width="24" height="5" fill="currentColor" />
      <rect x="20" y="41" width="24" height="5" fill="currentColor" />
    </svg>
  );
}

export const equalHousingStatement =
  "Equal Housing Opportunity. Vaknin Holdings does business in accordance with the Fair Housing Act and does not discriminate on the basis of race, color, religion, sex, disability, familial status, national origin, or any other characteristic protected by applicable law.";
