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

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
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

export default function LogisticsPage() {
  return (
    <Layout>
      <section style={sectionHeadStyle}>
        <p style={sectionLabelStyle}>Logistics</p>
        <h2 style={headingStyle}>Order movement planned around clear delivery coordination.</h2>
        <p style={leadStyle}>
          From order confirmation to dispatch planning, we keep logistics focused
          on timing, documentation, and steady communication with buyers.
        </p>
      </section>

      <section style={gridStyle}>
        <article style={cardStyle}>
          <h3>Dispatch Coordination</h3>
          <p>Shipment preparation aligned with order size and required timelines.</p>
        </article>
        <article style={cardStyle}>
          <h3>Documentation Flow</h3>
          <p>Support for commercial details and order records needed during movement.</p>
        </article>
        <article style={cardStyle}>
          <h3>Delivery Updates</h3>
          <p>Practical communication around status, scheduling, and order follow-through.</p>
        </article>
      </section>
    </Layout>
  );
}
