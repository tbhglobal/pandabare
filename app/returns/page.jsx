import { pageMetadata } from "@/lib/seo.mjs";
import LegalPage, { Section, P, List, Email, ConsumerLaw } from "@/components/LegalPage";

export const metadata = pageMetadata({ title: "Returns & Refunds | PandaBare", description: "How PandaBare returns work: the 30-day comfort guarantee, faulty or wrong items, and your rights under Australian Consumer Law.", path: "/returns/" });

export default function ReturnsPage() {
  return (
    <LegalPage title="Returns & refunds" intro="Something not right? Email us and we'll sort it out.">
      <Section title="30-day comfort guarantee">
        <P>If your PandaBare socks or Wristies aren&apos;t the most comfortable things you own, let us know within 30 days of delivery and we&apos;ll sort it out.</P>
        <P>This is on top of your rights under Australian Consumer Law. It doesn&apos;t replace or limit them, and those rights can last longer than 30 days.</P>
      </Section>
      <Section title="Faulty, damaged or wrong item">
        <P>Email us as soon as you notice the problem. If an item has a major failure, you can choose a refund or a replacement. If the problem is minor, we&apos;ll fix it by repair, replacement or refund within a reasonable time.</P>
        <P>You won&apos;t pay return postage on an item that turns out to be faulty, damaged on arrival or not what you ordered.</P>
      </Section>
      <Section title="How to start a return">
        <P>Email <Email /> before sending anything back, and include:</P>
        <List items={["Your order number, or the email address you ordered with", "The product, colour and size", "What's wrong, with a photo if the item is faulty or damaged"]} />
        <P>We&apos;ll reply with the next step.</P>
      </Section>
      <Section title="Your rights under Australian Consumer Law">
        <ConsumerLaw />
      </Section>
    </LegalPage>
  );
}
