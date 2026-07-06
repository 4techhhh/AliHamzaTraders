import { CSSProperties } from "react";
import Layout from "../components/Layout";

const sectionHeadStyle: CSSProperties = {
  marginBottom: "1rem",
};

const sectionLabelStyle: CSSProperties = {
  margin: "0 0 0.75rem",
  textTransform: "uppercase",
  letterSpacing: "0.2em",
  fontSize: "0.78rem",
  fontWeight: 700,
  color: "#9d5f24",
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2rem, 4vw, 4.25rem)",
  lineHeight: 0.95,
  letterSpacing: "-0.04em",
};

const leadStyle: CSSProperties = {
  maxWidth: "58ch",
  fontSize: "1.06rem",
  color: "#52606d",
};

const listWrapStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "1rem",
  marginTop: "2rem",
};

const cardStyle: CSSProperties = {
  borderRadius: "24px",
  padding: "1.5rem",
  background: "rgba(255, 255, 255, 0.75)",
  border: "1px solid rgba(31, 41, 51, 0.08)",
  boxShadow: "0 20px 60px rgba(84, 67, 41, 0.08)",
};

export default function SourcingPage() {
  return (
    <Layout>
      <section style={sectionHeadStyle}>
        <p style={sectionLabelStyle}>Sourcing</p>
        <h2 style={headingStyle}>Product sourcing aligned with quality and volume targets.</h2>
        <p style={leadStyle}>
          We help buyers identify suitable towel ranges, confirm requirements,
          and prepare supply options that match business use and pricing needs.
        </p>
      </section>

      <section style={listWrapStyle}>
        <article style={cardStyle}>
          <h3>Requirement Matching</h3>
          <p>Selection support for towel weight, size, finish, and target market use.</p>
        </article>
        <article style={cardStyle}>
          <h3>Bulk Order Planning</h3>
          <p>Structured sourcing for recurring wholesale and hospitality demand.</p>
        </article>
        <article style={cardStyle}>
          <h3>Supply Review</h3>
          <p>Focused coordination around availability, timelines, and order readiness.</p>
        </article>
      </section>
    </Layout>
  );
}
