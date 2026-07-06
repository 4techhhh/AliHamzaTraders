import { CSSProperties, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const footerOuterStyle: CSSProperties = {
  width: "100%",
  background: "#050505",
  color: "#f4f4f4",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  marginTop: 0,
};

const footerInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  padding: "2rem 0 1.25rem",
};

const columnsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "2rem",
  alignItems: "start",
};

const columnTitleStyle: CSSProperties = {
  margin: "0 0 1rem",
  fontSize: "1.15rem",
  fontWeight: 700,
  color: "#ffffff",
};

const brandBlockStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.75rem",
  textDecoration: "none",
  marginBottom: "1.5rem",
};

const brandMarkStyle: CSSProperties = {
  width: "42px",
  height: "42px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "10px",
  background: "linear-gradient(135deg, #f23c43 0%, #850e14 100%)",
  color: "#fff",
  fontSize: "0.95rem",
  fontWeight: 800,
  fontStyle: "italic",
  boxShadow: "0 12px 26px rgba(177, 24, 32, 0.3)",
};

const brandCopyStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  lineHeight: 1,
};

const brandNameStyle: CSSProperties = {
  color: "#ffffff",
  fontSize: "1.32rem",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  textDecoration: "none",
};

const brandSubtitleStyle: CSSProperties = {
  marginTop: "0.2rem",
  color: "#d95b61",
  fontSize: "0.56rem",
  textTransform: "uppercase",
  letterSpacing: "0.18em",
  fontWeight: 700,
  textDecoration: "none",
};

const linkListStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.85rem",
};

const textStyle: CSSProperties = {
  margin: 0,
  color: "#dfdfdf",
  fontSize: "0.95rem",
  lineHeight: 1.45,
  textDecoration: "none",
};

const introTextStyle: CSSProperties = {
  ...textStyle,
  maxWidth: "25ch",
  fontSize: "1rem",
  lineHeight: 1.6,
};

const dividerStyle: CSSProperties = {
  borderTop: "1px solid rgba(255, 255, 255, 0.12)",
  marginTop: "1.75rem",
  paddingTop: "1rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "1rem",
  flexWrap: "wrap",
};

const copyrightStyle: CSSProperties = {
  margin: 0,
  color: "#dadada",
  fontSize: "0.95rem",
};

const navLinkStyle: CSSProperties = {
  ...textStyle,
  cursor: "pointer",
};

export default function Footer() {
  const [screenWidth, setScreenWidth] = useState(() => window.innerWidth);

  const isMobile = screenWidth < 768;
  const isTablet = screenWidth >= 768 && screenWidth < 1024;

  useEffect(() => {
    function handleResize() {
      setScreenWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const responsiveFooterInnerStyle: CSSProperties = {
    ...footerInnerStyle,
    padding: isMobile ? "1.5rem 0 1rem" : isTablet ? "1.75rem 0 1rem" : footerInnerStyle.padding,
  };

  const responsiveColumnsStyle: CSSProperties = {
    ...columnsStyle,
    gridTemplateColumns: isMobile
      ? "1fr"
      : isTablet
        ? "repeat(2, minmax(0, 1fr))"
        : columnsStyle.gridTemplateColumns,
    gap: isMobile ? "1.5rem" : isTablet ? "1.75rem" : columnsStyle.gap,
  };

  const responsiveColumnTitleStyle: CSSProperties = {
    ...columnTitleStyle,
    fontSize: isMobile ? "1.02rem" : columnTitleStyle.fontSize,
    margin: isMobile ? "0 0 0.75rem" : columnTitleStyle.margin,
  };

  const responsiveBrandBlockStyle: CSSProperties = {
    ...brandBlockStyle,
    gap: isMobile ? "0.6rem" : brandBlockStyle.gap,
    marginBottom: isMobile ? "1rem" : brandBlockStyle.marginBottom,
  };

  const responsiveBrandMarkStyle: CSSProperties = {
    ...brandMarkStyle,
    width: isMobile ? "38px" : brandMarkStyle.width,
    height: isMobile ? "38px" : brandMarkStyle.height,
    fontSize: isMobile ? "0.88rem" : brandMarkStyle.fontSize,
  };

  const responsiveBrandNameStyle: CSSProperties = {
    ...brandNameStyle,
    fontSize: isMobile ? "1.1rem" : brandNameStyle.fontSize,
  };

  const responsiveBrandSubtitleStyle: CSSProperties = {
    ...brandSubtitleStyle,
    fontSize: isMobile ? "0.48rem" : brandSubtitleStyle.fontSize,
    letterSpacing: isMobile ? "0.14em" : brandSubtitleStyle.letterSpacing,
  };

  const responsiveTextStyle: CSSProperties = {
    ...textStyle,
    fontSize: isMobile ? "0.9rem" : textStyle.fontSize,
  };

  const responsiveIntroTextStyle: CSSProperties = {
    ...introTextStyle,
    maxWidth: isMobile ? "100%" : introTextStyle.maxWidth,
    fontSize: isMobile ? "0.95rem" : introTextStyle.fontSize,
  };

  const responsiveDividerStyle: CSSProperties = {
    ...dividerStyle,
    marginTop: isMobile ? "1.25rem" : dividerStyle.marginTop,
    paddingTop: isMobile ? "0.85rem" : dividerStyle.paddingTop,
    flexDirection: isMobile ? "column" : "row",
    alignItems: isMobile ? "flex-start" : dividerStyle.alignItems,
  };

  const responsiveCopyrightStyle: CSSProperties = {
    ...copyrightStyle,
    fontSize: isMobile ? "0.88rem" : copyrightStyle.fontSize,
  };

  return (
    <footer style={footerOuterStyle}>
      <div style={responsiveFooterInnerStyle}>
        <div style={responsiveColumnsStyle}>
          <div>
            <div style={responsiveBrandBlockStyle}>
              <span style={responsiveBrandMarkStyle} aria-hidden="true">
                AH
              </span>
              <span style={brandCopyStyle}>
                <span style={responsiveBrandNameStyle}>AliHamzaTraders</span>
                <span style={responsiveBrandSubtitleStyle}>International Textile Trading</span>
              </span>
            </div>
            <p style={responsiveIntroTextStyle}>
              Established in 1973, Ali Hamza Traders has four decades of
              manufacturing and marketing experience.
            </p>
          </div>

          <div>
            <h3 style={responsiveColumnTitleStyle}>Business Unit</h3>
            <div style={linkListStyle}>
              <p style={responsiveTextStyle}>LA-1/A Block 22 FB Area, Karachi. 75950. Pakistan</p>
              <p style={responsiveTextStyle}>+92 21 36378907-8</p>
              <p style={responsiveTextStyle}>+92300-2014709</p>
              <p style={responsiveTextStyle}>+92321-2014709</p>
              <p style={responsiveTextStyle}>+92 21 36378914</p>
              <p style={responsiveTextStyle}>AliHamza traders@gmail.com</p>
            </div>
          </div>

          <div>
            <h3 style={responsiveColumnTitleStyle}>Logistics</h3>
            <div style={linkListStyle}>
              <NavLink to="/about" style={navLinkStyle}>
                About Us
              </NavLink>
              <NavLink to="/sourcing" style={navLinkStyle}>
                Sourcing
              </NavLink>
              <NavLink to="/logistics" style={navLinkStyle}>
                Logistics
              </NavLink>
              <NavLink to="/contact" style={navLinkStyle}>
                Contact
              </NavLink>
            </div>
          </div>
        </div>

        <div style={responsiveDividerStyle}>
          <p style={responsiveCopyrightStyle}>All rights reserved AliHamzaTraders.</p>
        </div>
      </div>
    </footer>
  );
}
