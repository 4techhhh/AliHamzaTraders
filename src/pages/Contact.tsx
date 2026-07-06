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

const contactPanelStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "1rem",
  marginTop: "2rem",
};

const contactCardStyle: CSSProperties = {
  borderRadius: "24px",
  padding: "1.5rem",
  background: "rgba(255, 255, 255, 0.75)",
  border: "1px solid rgba(31, 41, 51, 0.08)",
  boxShadow: "0 20px 60px rgba(84, 67, 41, 0.08)",
};

const accentCardStyle: CSSProperties = {
  ...contactCardStyle,
  background: "linear-gradient(180deg, #af6e2a 0%, #8a541e 100%)",
  color: "#fff8ef",
};

export default function ContactPage() {
  return (
    <Layout>
      <section style={sectionHeadStyle}>
        <p style={sectionLabelStyle}>Contact</p>
        <h2 style={headingStyle}>Start Your Order Inquiry</h2>
        <p style={leadStyle}>
          Reach out for product details, pricing, or bulk towel requirements.
        </p>
      </section>

      <section style={contactPanelStyle}>
        <div style={contactCardStyle}>
          <h3>Business Details</h3>
          <p>Email: sales@alihamzatraders.com</p>
          <p>Phone: +92 300 0000000</p>
          <p>Location: Pakistan</p>
        </div>
        <div style={accentCardStyle}>
          <h3>Best For</h3>
          <p>Retail shop supply</p>
          <p>Hotel towel restocking</p>
          <p>Household bulk purchases</p>
        </div>
      </section>
    </Layout>
  );
}
