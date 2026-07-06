import { CSSProperties } from "react";
import Layout from "../components/Layout";
import { products } from "../data/products";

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

const productGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "1rem",
  marginTop: "2rem",
};

const categorySectionStyle: CSSProperties = {
  marginTop: "3rem",
};

const productCardStyle: CSSProperties = {
  borderRadius: "24px",
  padding: "1.5rem",
  background: "rgba(255, 255, 255, 0.75)",
  border: "1px solid rgba(31, 41, 51, 0.08)",
  boxShadow: "0 20px 60px rgba(84, 67, 41, 0.08)",
};

const productTagStyle: CSSProperties = {
  margin: "0 0 0.75rem",
  textTransform: "uppercase",
  letterSpacing: "0.2em",
  fontSize: "0.78rem",
  fontWeight: 700,
  color: "#9d5f24",
};

export default function ProductsPage() {
  return (
    <Layout>
      <section id="towel" style={sectionHeadStyle}>
        <p style={sectionLabelStyle}>Products</p>
        <h2 style={headingStyle}>Towel Collection</h2>
        <p style={leadStyle}>
          A focused selection built around daily use, hospitality demand, and
          wholesale supply.
        </p>
      </section>

      <section style={productGridStyle}>
        {products.map((product) => (
          <article key={product.name} style={productCardStyle}>
            <p style={productTagStyle}>Towel Range</p>
            <h3>{product.name}</h3>
            <p>{product.detail}</p>
          </article>
        ))}
      </section>

      <section id="bed-lines" style={categorySectionStyle}>
        <p style={sectionLabelStyle}>Products</p>
        <h2 style={headingStyle}>Bed Lines</h2>
        <p style={leadStyle}>
          Bed linen options for hospitality, retail, and wholesale programs,
          prepared for custom sizing, fabric selection, and consistent supply.
        </p>
      </section>

      <section id="kitchen" style={categorySectionStyle}>
        <p style={sectionLabelStyle}>Products</p>
        <h2 style={headingStyle}>Kitchen</h2>
        <p style={leadStyle}>
          Kitchen textile lines including practical everyday-use articles built
          for durable finishing and repeat bulk orders.
        </p>
      </section>
    </Layout>
  );
}
