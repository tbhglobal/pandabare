import Announce from "@/components/Announce";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = { fontFamily: "var(--font-serif), serif", fontWeight: 600 };
const p = { fontSize: 16.5, lineHeight: 1.75, color: "#2a2a28", marginBottom: 14 };

export const A = ({ href, children }) => (
  <a href={href} style={{ color: "var(--forest)", textDecoration: "underline" }}>{children}</a>
);
export const Email = () => <A href="mailto:orders@pandabare.me">orders@pandabare.me</A>;
export const P = ({ children }) => <p style={p}>{children}</p>;
export const List = ({ items }) => (
  <ul style={{ ...p, paddingLeft: 22 }}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
);
export const Section = ({ title, children }) => (
  <section style={{ padding: "36px 0 22px", borderTop: "1px solid rgba(26,26,26,.1)" }}>
    <h2 style={{ ...serif, fontSize: 26, lineHeight: 1.2, marginBottom: 14 }}>{title}</h2>
    {children}
  </section>
);

// Text prescribed for goods under the Australian Consumer Law. Do not reword.
export const ConsumerLaw = () => (
  <P>
    Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. You are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.
  </P>
);

export default function LegalPage({ title, intro, updated = "25 December 2026", children }) {
  return (
    <>
      <a className="pb-skip-link" href="#main-content">Skip to content</a>
      <Announce />
      <Header />
      <main id="main-content" style={{ background: "var(--cream)" }}>
        <div className="wrap" style={{ maxWidth: 760, paddingTop: 72, paddingBottom: 96 }}>
          <span className="eyebrow">Help</span>
          <h1 style={{ ...serif, fontWeight: 700, fontSize: "clamp(32px,4vw,48px)", lineHeight: 1.1, margin: "12px 0 14px" }}>{title}</h1>
          <p style={{ fontSize: 18, color: "var(--ink-soft)", marginBottom: 10 }}>{intro}</p>
          <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 36 }}>Last updated {updated}</p>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
