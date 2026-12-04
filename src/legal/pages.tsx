import { LegalLayout, Section, LAST_UPDATED } from "./LegalLayout";
import { equalHousingStatement } from "../components/EqualHousing";
import { company } from "../content";

/** How to reach the company: a published email if there is one, otherwise the contact form. */
function ContactLine({ topic, start = false }: { topic: string; start?: boolean }) {
  return company.email ? (
    <>
      {start ? "Email" : "email"} us at <a href={`mailto:${company.email}`}>{company.email}</a> with “{topic}” in the subject line
    </>
  ) : (
    <>
      {start ? "Use" : "use"} the “Plan Your Next Step” form on our <a href="/#contact">website</a> and mention “{topic}” in your message
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy Policy                                                      */
/* ------------------------------------------------------------------ */
export function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal information {company.legalName} (“Vaknin Holdings,” “we,” “us”) collects
          through this website, how we use it, and the choices you have. In short: we only collect what you choose to send
          us, we use it to respond to you, and we do not sell it.
        </p>
      }
    >
      <Section title="1. Who we are">
        <p>
          {company.legalName} is a limited liability company formed in the State of {company.state} that identifies,
          acquires, and sells land in the United States. This policy applies to {company.site} and any page that links to
          it.
        </p>
      </Section>

      <Section title="2. Information we collect">
        <p>
          <strong>Information you give us.</strong> When you submit the “Plan Your Next Step” form, we collect your full
          name, email address, phone number, and anything you write in the message box. Please do not include sensitive
          information such as Social Security numbers, financial account details, or health information.
        </p>
        <p>
          <strong>Information collected automatically.</strong> Like any website, our hosting provider automatically
          receives standard technical data when you visit, such as your IP address, browser type, device type, the pages
          requested, and the date and time. This data is used to deliver the site, keep it secure, and diagnose problems.
        </p>
        <p>
          <strong>No cookies, analytics, or advertising trackers.</strong> This website does not use cookies, analytics
          tools, advertising pixels, or social-media trackers, and it does not track you across other websites. Our fonts
          and images are served from our own website, not from third-party servers.
        </p>
      </Section>

      <Section title="3. How we use your information">
        <ul>
          <li>to read and respond to your inquiry by email, phone, or text message;</li>
          <li>to discuss land and properties you have asked about;</li>
          <li>to operate, secure, and improve this website; and</li>
          <li>to comply with legal obligations and protect our legal rights.</li>
        </ul>
        <p>We do not use your information for automated decision-making or profiling.</p>
      </Section>

      <Section title="4. How we share information">
        <p>
          <strong>We do not sell your personal information, and we do not share it for cross-context behavioral
          advertising.</strong> We share it only:
        </p>
        <ul>
          <li>
            with service providers that help us run this website and deliver your messages to us — our website hosting
            provider (Vercel Inc.), our form-delivery service (EmailJS), and our email provider — who may use it only to provide those services;
          </li>
          <li>with professionals advising us, such as attorneys or accountants, under duties of confidentiality;</li>
          <li>when required by law, subpoena, or court order, or to protect our rights or the safety of others; and</li>
          <li>with a successor entity if our business is reorganized, merged, or sold, subject to this policy.</li>
        </ul>
        <p>
          We do not disclose personal information to third parties for their own direct-marketing purposes (California
          Civil Code § 1798.83).
        </p>
      </Section>

      <Section title="5. How long we keep it">
        <p>
          We keep inquiry information only as long as needed to respond to you, to continue a conversation you started,
          and to maintain reasonable business records, and then delete it. Technical logs kept by our hosting provider are
          retained for a limited period under its own policies.
        </p>
      </Section>

      <Section title="6. How we protect it">
        <p>
          This website is served only over an encrypted (HTTPS) connection. Form submissions are not stored in a website
          database; they are sent to our inbox through our form-delivery service. Access to inquiries is limited to the people who need them to
          respond. No method of transmission or storage is completely secure, but we use reasonable administrative,
          technical, and physical safeguards appropriate to the size of our business and the information we hold.
        </p>
      </Section>

      <Section title="7. Your choices and rights">
        <p>
          Wherever you live in the United States, you can ask us to tell you what personal information we hold about you,
          to correct it, or to delete it, and you can ask us to stop contacting you at any time. To make a request,{" "}
          <ContactLine topic="Privacy request" />. We may need to verify your identity before acting, and we will respond
          within the time required by applicable law (and in any case within 45 days). We will not discriminate against you
          for exercising your rights.
        </p>
        <p>
          <strong>Text messages and calls:</strong> if we text you about your inquiry, you can reply “STOP” at any time,
          or tell us during a call, and we will stop.
        </p>
      </Section>

      <Section title="8. “Do Not Track” and Global Privacy Control">
        <p>
          Because this website does not track visitors over time or across third-party websites, it operates the same way
          whether or not your browser sends a “Do Not Track” signal or a Global Privacy Control signal. No third parties
          collect personal information about your online activities over time or across websites through our site.
        </p>
      </Section>

      <Section title="9. Children">
        <p>
          This website is intended for adults and is not directed to children. We do not knowingly collect personal
          information from children under 13. If you believe a child has sent us information, please contact us and we will
          delete it.
        </p>
      </Section>

      <Section title="10. Links to other websites">
        <p>
          If this website links to other sites, their own privacy practices apply. We are not responsible for the content
          or privacy practices of other websites.
        </p>
      </Section>

      <Section title="11. Changes to this policy">
        <p>
          We may update this policy from time to time. When we do, we will post the new version on this page and change the
          “Last updated” date at the top. If a change is material, we will make it prominent on this website.
        </p>
      </Section>

      <Section title="12. Contact us">
        <p>
          Questions about this policy or our privacy practices? <ContactLine topic="Privacy" start />.
        </p>
        <p className="text-[0.95rem] text-mute">Effective date: {LAST_UPDATED}.</p>
      </Section>
    </LegalLayout>
  );
}

/* ------------------------------------------------------------------ */
/* Terms of Use                                                        */
/* ------------------------------------------------------------------ */
export function TermsOfUse() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Use"
      intro={
        <p>
          These terms govern your use of {company.site}, operated by {company.legalName}. By using this website, you agree to
          them. If you do not agree, please do not use the website.
        </p>
      }
    >
      <Section title="1. Information only — not an offer">
        <p>
          This website presents general information about Vaknin Holdings and about buying land. Nothing on it is an offer
          to sell, a solicitation of an offer to buy, or a commitment regarding any specific property, price, or terms. Any
          property will be offered separately, with details specific to that parcel, and any purchase will be governed only
          by a written agreement signed by both parties.
        </p>
      </Section>

      <Section title="2. Images and illustrations">
        <p>
          The images on this website, including families, homes, and neighborhoods, are concept visualizations created to
          illustrate our vision. They do not depict properties offered for sale, projects developed by the company, or real
          people, and they do not represent any promise about what can be built on any parcel.
        </p>
      </Section>

      <Section title="3. No professional advice">
        <p>
          Content on this website is not legal, tax, financial, investment, engineering, zoning, or real-estate advice.
          Whether land can be built on, its permitted uses, access, utilities, environmental conditions, taxes, and costs
          depend on the specific property and on local rules. Before buying any land, you should conduct your own due
          diligence and consult qualified, licensed professionals of your choice.
        </p>
        <p>
          Using this website or contacting us does not create any agency, brokerage, fiduciary, or advisory relationship
          between you and Vaknin Holdings.
        </p>
      </Section>

      <Section title="4. Accuracy">
        <p>
          We try to keep the information on this website accurate and current, but we do not guarantee that it is complete,
          accurate, or up to date, and it may change without notice.
        </p>
      </Section>

      <Section title="5. Communications">
        <p>
          When you submit the contact form, you agree that we may contact you by email, phone, or text message about your
          inquiry, as described in our <a href="/privacy">Privacy Policy</a>. You can ask us to stop at any time. Message and
          data rates may apply.
        </p>
      </Section>

      <Section title="6. Acceptable use">
        <p>
          You agree not to misuse this website — for example, by submitting false information or information about someone
          else without permission, sending spam, attempting to gain unauthorized access, interfering with its operation, or
          using automated tools to scrape it.
        </p>
      </Section>

      <Section title="7. Intellectual property">
        <p>
          The website’s design, text, images, logo, and other content belong to {company.legalName} or its licensors and are
          protected by law. You may view and print pages for your personal, non-commercial use; any other use requires our
          prior written permission.
        </p>
      </Section>

      <Section title="8. Fair housing">
        <p>{equalHousingStatement}</p>
      </Section>

      <Section title="9. Disclaimer of warranties">
        <p>
          The website is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all
          warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and
          non-infringement.
        </p>
      </Section>

      <Section title="10. Limitation of liability">
        <p>
          To the fullest extent permitted by law, {company.legalName} will not be liable for any indirect, incidental,
          special, consequential, or punitive damages, or for any loss arising from your reliance on information on this
          website. Nothing in these terms limits any liability that cannot be limited under applicable law.
        </p>
      </Section>

      <Section title="11. Governing law">
        <p>
          These terms are governed by the laws of the State of {company.state}, without regard to its conflict-of-law
          rules. Any dispute relating to this website will be brought in the state or federal courts located in the State
          of {company.state}, unless applicable law requires otherwise.
        </p>
      </Section>

      <Section title="12. Changes and contact">
        <p>
          We may update these terms by posting a new version on this page with a new “Last updated” date. Questions about
          these terms? <ContactLine topic="Terms of Use" start />.
        </p>
      </Section>
    </LegalLayout>
  );
}

/* ------------------------------------------------------------------ */
/* Accessibility Statement                                             */
/* ------------------------------------------------------------------ */
export function AccessibilityStatement() {
  return (
    <LegalLayout
      eyebrow="Accessibility"
      title="Accessibility Statement"
      intro={
        <p>
          Vaknin Holdings wants everyone, including people with disabilities, to be able to use this website. We aim to
          meet the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA.
        </p>
      }
    >
      <Section title="What we have done">
        <ul>
          <li>Text and controls meet WCAG AA color-contrast requirements.</li>
          <li>Every image has a text description, and decorative elements are hidden from screen readers.</li>
          <li>The whole site works with a keyboard alone, with a visible focus indicator and a “Skip to content” link.</li>
          <li>Headings, landmarks, and form labels are structured for screen readers; form errors are announced.</li>
          <li>Animations are switched off automatically when your device is set to reduce motion.</li>
          <li>The layout adapts to phones, tablets, and zoom levels up to 200% without losing content.</li>
        </ul>
      </Section>

      <Section title="How we test">
        <p>
          On {LAST_UPDATED}, we tested this website with the axe-core automated accessibility checker against WCAG 2.2 AA
          rules on desktop and mobile screen sizes, and checked keyboard navigation and reduced-motion behavior manually. We
          review accessibility whenever the website changes.
        </p>
      </Section>

      <Section title="Known limitations">
        <p>
          Automated testing cannot catch every issue. If any part of this website is difficult for you to use, we want to
          know and will fix it.
        </p>
      </Section>

      <Section title="Feedback and assistance">
        <p>
          If you have trouble using this website or need information in a different format, please{" "}
          <ContactLine topic="Accessibility" />. Tell us the page and the problem, and how we can reach you. We aim to respond
          within 5 business days and will work with you to provide the information you need.
        </p>
      </Section>
    </LegalLayout>
  );
}
