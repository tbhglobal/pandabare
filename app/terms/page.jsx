import { pageMetadata } from "@/lib/seo.mjs";
import LegalPage, { Section, P, Email, A, ConsumerLaw } from "@/components/LegalPage";

export const metadata = pageMetadata({ title: "Terms of Service | PandaBare", description: "The terms for shopping with PandaBare: orders, prices, payment, Australian delivery, returns and your consumer rights.", path: "/terms/" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" intro="The plain-English rules for using this website and buying from PandaBare.">
      <Section title="Who you're buying from">
        <P>PandaBare is run by TBH Global, based in South Australia. &quot;We&quot; and &quot;us&quot; mean TBH Global, trading as PandaBare. TBH Global is the name shown at checkout. Contact us at <Email />.</P>
      </Section>
      <Section title="Your consumer rights come first">
        <P>Nothing in these terms excludes, restricts or changes your rights under Australian Consumer Law.</P>
        <ConsumerLaw />
      </Section>
      <Section title="Prices and payment">
        <P>Prices are in Australian dollars. Delivery is added in your cart, and you&apos;ll see the full total before you pay. Payments are processed by Stripe and the payment options shown at checkout.</P>
      </Section>
      <Section title="Orders">
        <P>Please check the colour, size, quantity and delivery address before paying. If we can&apos;t supply an item, or it was listed at an obviously wrong price, we&apos;ll contact you. If the order can&apos;t go ahead, we&apos;ll refund what you paid for the affected items, including any delivery charge that no longer applies.</P>
        <P>Need to change or cancel? Email us as soon as possible and we&apos;ll do our best before it ships.</P>
      </Section>
      <Section title="Delivery">
        <P>We deliver within Australia. Delivery is A$10, or free on orders of A$50 or more. If your order hasn&apos;t arrived, email us and we&apos;ll look into it. See <A href="/help/#shipping">shipping information</A>.</P>
      </Section>
      <Section title="Returns">
        <P>Our <A href="/returns/">returns page</A> covers the 30-day comfort guarantee and what to do if something is faulty.</P>
      </Section>
      <Section title="Product information and guides">
        <P>Colours can look a little different from screen to screen. Our guides are general information, not medical advice. For a health concern, talk to your doctor or podiatrist.</P>
      </Section>
      <Section title="Using this website">
        <P>The PandaBare name, logo, photos and writing belong to us or are used with permission. Please ask before using them commercially. Don&apos;t misuse the website or try to disrupt it.</P>
        <P>We link to some websites we don&apos;t control, and we&apos;re not responsible for their content.</P>
      </Section>
      <Section title="Privacy, changes and governing law">
        <P>Our <A href="/privacy/">privacy policy</A> explains how we handle your information. We may update these terms, but the version published when you place an order applies to that order.</P>
        <P>These terms are governed by the laws of South Australia. This doesn&apos;t take away any consumer protection you have where you live.</P>
      </Section>
    </LegalPage>
  );
}
