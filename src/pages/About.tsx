import { CSSProperties } from "react";
import Layout from "../components/Layout";

const heroSectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: "-2rem",
  backgroundImage:
    "linear-gradient(rgba(16, 16, 16, 0.58), rgba(16, 16, 16, 0.58)), url(https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1600&q=80)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  color: "#ffffff",
  borderRadius: "0",
  overflow: "hidden",
  boxShadow: "0 18px 50px rgba(0, 0, 0, 0.18)",
};

const heroInnerStyle: CSSProperties = {
  minHeight: "180px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "1.5rem 2rem",
  textAlign: "center",
};

const labelStyle: CSSProperties = {
  display: "none",
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2rem, 4vw, 3.2rem)",
  lineHeight: 1,
  letterSpacing: "-0.03em",
  maxWidth: "none",
  textShadow: "0 4px 14px rgba(0, 0, 0, 0.35)",
};

const storySectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  background: "#0b0b0b",
  color: "#ffffff",
  padding: "2.25rem 0",
};

const storyInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2rem",
  alignItems: "start",
};

const storyImageStyle: CSSProperties = {
  display: "block",
  width: "100%",
  minHeight: "320px",
  objectFit: "cover",
};

const storyTextWrapStyle: CSSProperties = {
  maxWidth: "620px",
};

const storyLabelStyle: CSSProperties = {
  margin: "0 0 0.6rem",
  color: "#d63a3a",
  fontSize: "0.9rem",
  fontWeight: 700,
};

const storyHeadingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.9rem, 4vw, 3rem)",
  lineHeight: 1.12,
  fontWeight: 800,
  maxWidth: "14ch",
};

const storyParagraphStyle: CSSProperties = {
  margin: "1rem 0 0",
  color: "#d2d2d2",
  fontSize: "0.98rem",
  lineHeight: 1.7,
};

const motiveSectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  background: "#ffffff",
  padding: "2.5rem 0 3rem",
};

const motiveInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
};

const motiveHeadingStyle: CSSProperties = {
  margin: 0,
  textAlign: "center",
  color: "#1f2933",
  fontSize: "clamp(2rem, 3vw, 2.8rem)",
  fontWeight: 800,
};

const motiveSubStyle: CSSProperties = {
  margin: "0.5rem 0 2rem",
  textAlign: "center",
  color: "#6b7280",
  fontSize: "0.95rem",
};

const motiveGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "1rem",
};

const motiveCardStyle: CSSProperties = {
  background: "#121212",
  color: "#ffffff",
  border: "2px solid #bb2b31",
  borderRadius: "8px",
  padding: "1.5rem",
  minHeight: "270px",
  boxShadow: "0 14px 34px rgba(0, 0, 0, 0.14)",
};

const motiveCardTitleStyle: CSSProperties = {
  margin: "0 0 1rem",
  fontSize: "1.35rem",
  fontWeight: 800,
};

const motiveListStyle: CSSProperties = {
  margin: 0,
  paddingLeft: "1.1rem",
  color: "#d3d3d3",
  lineHeight: 1.75,
};

const sourcingSectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  background: "#2f2f2f",
  color: "#ffffff",
  padding: "2.5rem 0",
};

const sourcingInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2rem",
  alignItems: "center",
};

const sourcingTextWrapStyle: CSSProperties = {
  maxWidth: "560px",
};

const sourcingLabelStyle: CSSProperties = {
  margin: "0 0 0.55rem",
  color: "#d84a4a",
  fontSize: "0.88rem",
  fontWeight: 700,
};

const sourcingHeadingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.85rem, 4vw, 3rem)",
  lineHeight: 1.1,
  fontWeight: 800,
  maxWidth: "14ch",
};

const sourcingParagraphStyle: CSSProperties = {
  margin: "1rem 0 0",
  color: "#e0e0e0",
  fontSize: "0.97rem",
  lineHeight: 1.7,
};

const sourcingImageStyle: CSSProperties = {
  display: "block",
  width: "100%",
  minHeight: "320px",
  objectFit: "cover",
};

const networkSectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  background: "#ffffff",
  color: "#1f2933",
  padding: "2.5rem 0",
};

const networkInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2rem",
  alignItems: "center",
};

const networkTextWrapStyle: CSSProperties = {
  maxWidth: "560px",
};

const networkLabelStyle: CSSProperties = {
  margin: "0 0 0.55rem",
  color: "#d84a4a",
  fontSize: "0.88rem",
  fontWeight: 700,
};

const networkHeadingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.85rem, 4vw, 3rem)",
  lineHeight: 1.1,
  fontWeight: 800,
  maxWidth: "14ch",
};

const networkParagraphStyle: CSSProperties = {
  margin: "1rem 0 0",
  color: "#4b5563",
  fontSize: "0.97rem",
  lineHeight: 1.7,
};

const networkImageStyle: CSSProperties = {
  display: "block",
  width: "100%",
  minHeight: "320px",
  objectFit: "cover",
};

const legacySectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  background: "#2f2f2f",
  color: "#ffffff",
  padding: "2.5rem 0",
};

const legacyInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2rem",
  alignItems: "center",
};

const legacyTextWrapStyle: CSSProperties = {
  maxWidth: "560px",
};

const legacyLabelStyle: CSSProperties = {
  margin: "0 0 0.55rem",
  color: "#d84a4a",
  fontSize: "0.88rem",
  fontWeight: 700,
};

const legacyHeading2Style: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.85rem, 4vw, 3rem)",
  lineHeight: 1.1,
  fontWeight: 800,
  maxWidth: "13ch",
  color: "#ffffff",
};

const legacyParagraph2Style: CSSProperties = {
  margin: "1rem 0 0",
  color: "#e0e0e0",
  fontSize: "0.97rem",
  lineHeight: 1.7,
};

const legacyImage2Style: CSSProperties = {
  display: "block",
  width: "100%",
  minHeight: "320px",
  objectFit: "cover",
};

export default function AboutPage() {
  return (
    <Layout>
      <section style={heroSectionStyle}>
        <div style={heroInnerStyle}>
          <div>
            <p style={labelStyle}>About Us</p>
            <h2 style={headingStyle}>About Us</h2>
          </div>
        </div>

      </section>

      <section style={storySectionStyle}>
        <div style={storyInnerStyle}>
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
            alt="Ali Hamza Traders interior textile setup"
            style={storyImageStyle}
          />

          <div style={storyTextWrapStyle}>
            <p style={storyLabelStyle}>About Us</p>
            <h2 style={storyHeadingStyle}>
              AliHamzaTraders: An Ultimate Global Textile Trading and Sourcing
              Brand
            </h2>
            <p style={storyParagraphStyle}>
              Ali Hamza Traders has built its position through practical
              sourcing discipline, long-term buyer relationships, and a textile
              trading approach focused on reliability and commercial clarity.
            </p>
            <p style={storyParagraphStyle}>
              Our company works across product selection, supply coordination,
              and buyer support to help businesses source textile goods with
              confidence in both local and international markets.
            </p>
            <p style={storyParagraphStyle}>
              With steady communication, quality-focused evaluation, and
              consistent follow-through, we support clients who need dependable
              trading partners rather than short-term transactions.
            </p>
            <p style={storyParagraphStyle}>
              We continue to strengthen our business through disciplined service
              standards, stable sourcing channels, and an understanding of what
              serious buyers expect from a reliable textile company.
            </p>
          </div>
        </div>
      </section>

      <section style={motiveSectionStyle}>
        <div style={motiveInnerStyle}>
          <h2 style={motiveHeadingStyle}>Our Motive</h2>
          <p style={motiveSubStyle}>Core priorities that shape how we trade and source textiles.</p>

          <div style={motiveGridStyle}>
            <article style={motiveCardStyle}>
              <h3 style={motiveCardTitleStyle}>Sustainable Manufacturing</h3>
              <ul style={motiveListStyle}>
                <li>Focus on quality-oriented sourcing and dependable production standards.</li>
                <li>Build supplier relationships that support stable and repeatable delivery.</li>
                <li>Strengthen responsible processes that align with long-term business value.</li>
                <li>Work toward practical supply consistency rather than short-term volume alone.</li>
              </ul>
            </article>

            <article style={motiveCardStyle}>
              <h3 style={motiveCardTitleStyle}>Clean Technologies</h3>
              <ul style={motiveListStyle}>
                <li>Use modern coordination methods to improve communication and sourcing control.</li>
                <li>Limit inefficiencies in product selection, order flow, and trade documentation.</li>
                <li>Add structured management practices that help buyers plan with confidence.</li>
                <li>Support quality assessment and reliable execution across supply stages.</li>
              </ul>
            </article>

            <article style={motiveCardStyle}>
              <h3 style={motiveCardTitleStyle}>Green Products</h3>
              <ul style={motiveListStyle}>
                <li>Promote product ranges that meet practical buyer expectations for quality.</li>
                <li>Prioritize materials and finishes suited for repeated real-world use.</li>
                <li>Maintain sourcing choices that balance commercial value with product integrity.</li>
                <li>Support clients seeking dependable textiles for retail and hospitality supply.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section style={sourcingSectionStyle}>
        <div style={sourcingInnerStyle}>
          <div style={sourcingTextWrapStyle}>
            <p style={sourcingLabelStyle}>Our Global Sourcing</p>
            <h2 style={sourcingHeadingStyle}>Our Global Sourcing Network Details</h2>
            <p style={sourcingParagraphStyle}>
              Ali Hamza Traders continues to expand its sourcing relationships
              with a focus on practical quality evaluation, stable supply
              channels, and commercially dependable textile coordination.
            </p>
            <p style={sourcingParagraphStyle}>
              We work with production partners and trade networks that help us
              support different order scales, buyer priorities, and market
              expectations across a range of textile categories.
            </p>
            <p style={sourcingParagraphStyle}>
              Our network is built to improve consistency in selection,
              scheduling, and follow-through so clients can rely on dependable
              sourcing support rather than fragmented supply handling.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80"
            alt="Global textile sourcing process"
            style={sourcingImageStyle}
          />
        </div>
      </section>

      <section style={networkSectionStyle}>
        <div style={networkInnerStyle}>
          <div style={networkTextWrapStyle}>
            <p style={networkLabelStyle}>Who We Are</p>
            <h2 style={networkHeadingStyle}>Our Global Sourcing Network Details</h2>
            <p style={networkParagraphStyle}>
              Our sourcing structure is designed to give buyers access to
              dependable supply options, stable communication, and practical
              product coordination across textile categories.
            </p>
            <p style={networkParagraphStyle}>
              We continue to grow our network through relationships that support
              consistency in quality review, order planning, and timeline
              control for local and international customers.
            </p>
            <p style={networkParagraphStyle}>
              This approach helps us serve businesses that need more than a
              vendor. They need a sourcing partner with process discipline,
              product understanding, and reliable commercial follow-through.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
            alt="Textile production line and sourcing network"
            style={networkImageStyle}
          />
        </div>
      </section>

      <section style={legacySectionStyle}>
        <div style={legacyInnerStyle}>
          <img
            src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80"
            alt="Folded white towels"
            style={legacyImage2Style}
          />

          <div style={legacyTextWrapStyle}>
            <p style={legacyLabelStyle}>Bulk & Towel</p>
            <h2 style={legacyHeading2Style}>
              A Legacy of Sourcing Expertise since 1973
            </h2>
            <p style={legacyParagraph2Style}>
              Ali Hamza Traders continues its work with a sourcing approach
              shaped by experience, buyer confidence, and a clear understanding
              of textile trade priorities built over decades.
            </p>
            <p style={legacyParagraph2Style}>
              From product review to delivery coordination, we support clients
              who need stable service, dependable follow-through, and sourcing
              decisions grounded in commercial practicality.
            </p>
            <p style={legacyParagraph2Style}>
              Our long-standing presence in the market helps us evaluate options
              carefully and respond with the consistency that serious buyers
              expect from a reliable textile company.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
