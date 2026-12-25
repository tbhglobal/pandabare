import { pageMetadata } from "@/lib/seo.mjs";
import LegalPage, { Section, P, List, Email, A } from "@/components/LegalPage";

export const metadata = pageMetadata({ title: "Privacy Policy | PandaBare", description: "What personal information PandaBare collects, why we collect it, who handles it and how to ask for access, a correction or help.", path: "/privacy/" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" intro="What we collect, why we need it and who handles it.">
      <Section title="Who we are">
        <P>PandaBare is run by TBH Global, based in South Australia. In this policy, &quot;we&quot; means TBH Global, trading as PandaBare. For any privacy question, email <Email />.</P>
      </Section>
      <Section title="What we collect">
        <List items={[
          "Order details: your name, email, delivery address and what you bought. You enter these at checkout.",
          "Payment details: these go directly to Stripe, or to the payment option you choose, such as Apple Pay or Klarna. Your full card number never reaches our website.",
          "Messages: whatever you include when you email us.",
          "Website use: pages viewed, device and browser type, approximate location and how you found us, collected through Google Analytics.",
          "Technical data: our website host may process your IP address and basic request details to deliver the site and keep it secure.",
        ]} />
        <P>You can browse without telling us who you are. We can&apos;t deliver an order without your contact and delivery details.</P>
      </Section>
      <Section title="Why we use it">
        <List items={[
          "To take payment, deliver your order and send order updates",
          "To answer questions and handle returns",
          "To understand how the website is used and improve it",
          "To prevent fraud and meet our tax and legal obligations",
        ]} />
        <P>We don&apos;t sell your personal information.</P>
      </Section>
      <Section title="Cookies and browser storage">
        <P>Google Analytics uses cookies to measure visits. You can block or delete cookies in your browser, or install <A href="https://tools.google.com/dlpage/gaoptout">Google&apos;s Analytics opt-out add-on</A>. Your cart is saved in your own browser so it&apos;s still there when you come back.</P>
      </Section>
      <Section title="Who handles it">
        <P>We share only what&apos;s needed with the services that help run the shop:</P>
        <List items={[
          "Stripe and your chosen payment provider, for checkout and payment",
          "Delivery providers, to get your order to you",
          "Vercel, which hosts the website",
          "Google, for website analytics and fonts",
          "Our email provider and professional advisers, where needed",
          "Government or law enforcement, where the law requires it",
        ]} />
        <P>Some of these companies store or process information outside Australia, including in the United States. Their own privacy policies also apply.</P>
      </Section>
      <Section title="Keeping it safe">
        <P>Order information is available only to people who need it to run the shop. We keep it for as long as we need it for orders, returns, tax and legal records. No online service can promise perfect security, so please don&apos;t email us card details.</P>
      </Section>
      <Section title="Access, corrections and complaints">
        <P>Email <Email /> to ask for a copy of your information, correct it or make a privacy complaint. We may need to confirm who you are first. We aim to reply within 30 days.</P>
        <P>If you&apos;re not happy with our response, you can contact the <A href="https://www.oaic.gov.au/privacy/privacy-complaints">Office of the Australian Information Commissioner</A>.</P>
      </Section>
      <Section title="Changes to this policy">
        <P>If we change how we handle information, we&apos;ll update this page and the date at the top.</P>
      </Section>
    </LegalPage>
  );
}
