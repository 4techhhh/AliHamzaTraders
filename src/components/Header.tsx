import { CSSProperties, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const headerStyle: CSSProperties = {
  width: "100%",
  background:
    "linear-gradient(180deg, rgba(20, 20, 20, 0.98), rgba(11, 11, 11, 0.98)), linear-gradient(90deg, rgba(160, 24, 24, 0.2), transparent 40%)",
  borderBottom: "2px solid #671017",
  boxShadow: "0 18px 50px rgba(0, 0, 0, 0.24)",
};

const innerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  minHeight: "78px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1.5rem",
  flexWrap: "wrap",
  padding: "0.85rem 0",
};

const brandBlockStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.75rem",
  textDecoration: "none",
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

const navStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.25rem",
  flexWrap: "wrap",
};

const productMenuWrapStyle: CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
};

const productTriggerStyle: CSSProperties = {
  padding: "0.7rem 0.8rem",
  borderRadius: "999px",
  color: "#ffffff",
  fontSize: "0.72rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  background: "transparent",
  textDecoration: "none",
  cursor: "pointer",
};

const desktopDropdownStyle: CSSProperties = {
  position: "absolute",
  top: "100%",
  left: 0,
  minWidth: "220px",
  marginTop: "0.15rem",
  padding: "0.45rem",
  borderRadius: "12px",
  background: "rgba(18, 18, 18, 0.98)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  boxShadow: "0 18px 40px rgba(0, 0, 0, 0.32)",
  display: "flex",
  flexDirection: "column",
  gap: "0.15rem",
  zIndex: 20,
};

const dropdownLinkStyle: CSSProperties = {
  padding: "0.75rem 0.9rem",
  borderRadius: "8px",
  color: "#ffffff",
  textDecoration: "none",
  fontSize: "0.8rem",
  fontWeight: 600,
  background: "transparent",
};

function linkStyle(isActive: boolean): CSSProperties {
  return {
    padding: "0.7rem 0.8rem",
    borderRadius: "999px",
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    background: isActive ? "rgba(255, 255, 255, 0.08)" : "transparent",
  };
}

const quoteLinkStyle: CSSProperties = {
  padding: "0.8rem 1rem",
  marginLeft: "0.45rem",
  borderRadius: "6px",
  background: "linear-gradient(180deg, #df3742 0%, #af1621 100%)",
  color: "#fff",
  fontSize: "0.72rem",
  fontWeight: 800,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  boxShadow: "0 10px 24px rgba(175, 22, 33, 0.26)",
};

const mobileHeaderRowStyle: CSSProperties = {
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0.75rem",
};

const menuButtonStyle: CSSProperties = {
  width: "42px",
  height: "42px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "8px",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  background: "rgba(255, 255, 255, 0.06)",
  color: "#ffffff",
  cursor: "pointer",
  padding: 0,
};

const mobileMenuPanelStyle: CSSProperties = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "0.55rem",
  padding: "0.35rem 0 0.2rem",
};

export default function Header() {
  const [screenWidth, setScreenWidth] = useState(() => window.innerWidth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);

  const isMobile = screenWidth < 768;
  const isTablet = screenWidth >= 768 && screenWidth < 1024;

  useEffect(() => {
    function handleResize() {
      setScreenWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setIsMenuOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) {
      setIsProductMenuOpen(false);
    }
  }, [isMobile]);

  const responsiveInnerStyle: CSSProperties = {
    ...innerStyle,
    minHeight: isMobile ? "auto" : innerStyle.minHeight,
    alignItems: isMobile ? "flex-start" : innerStyle.alignItems,
    flexDirection: isMobile ? "column" : "row",
    flexWrap: isMobile ? "wrap" : "nowrap",
    gap: isMobile ? "0.85rem" : isTablet ? "1rem" : innerStyle.gap,
    padding: isMobile ? "0.75rem 0" : innerStyle.padding,
  };

  const responsiveBrandBlockStyle: CSSProperties = {
    ...brandBlockStyle,
    gap: isMobile ? "0.6rem" : brandBlockStyle.gap,
    width: isMobile ? "100%" : undefined,
  };

  const responsiveBrandMarkStyle: CSSProperties = {
    ...brandMarkStyle,
    width: isMobile ? "38px" : brandMarkStyle.width,
    height: isMobile ? "38px" : brandMarkStyle.height,
    fontSize: isMobile ? "0.88rem" : brandMarkStyle.fontSize,
  };

  const responsiveBrandNameStyle: CSSProperties = {
    ...brandNameStyle,
    fontSize: isMobile ? "1.1rem" : isTablet ? "1.2rem" : brandNameStyle.fontSize,
  };

  const responsiveBrandSubtitleStyle: CSSProperties = {
    ...brandSubtitleStyle,
    fontSize: isMobile ? "0.48rem" : brandSubtitleStyle.fontSize,
    letterSpacing: isMobile ? "0.14em" : brandSubtitleStyle.letterSpacing,
  };

  const responsiveNavStyle: CSSProperties = {
    ...navStyle,
    width: isMobile ? "100%" : "auto",
    justifyContent: isMobile ? "flex-start" : "flex-end",
    gap: isMobile ? "0.45rem" : isTablet ? "0.18rem" : navStyle.gap,
    flexWrap: isMobile ? "wrap" : "nowrap",
    marginLeft: isMobile ? 0 : "auto",
  };

  function responsiveLinkStyle(isActive: boolean): CSSProperties {
    return {
      ...linkStyle(isActive),
      width: isMobile ? "100%" : undefined,
      padding: isMobile ? "0.72rem 0.85rem" : isTablet ? "0.65rem 0.75rem" : linkStyle(isActive).padding,
      fontSize: isMobile ? "0.64rem" : isTablet ? "0.68rem" : linkStyle(isActive).fontSize,
      letterSpacing: isMobile ? "0.08em" : linkStyle(isActive).letterSpacing,
      textAlign: isMobile ? "left" : undefined,
    };
  }

  const responsiveQuoteLinkStyle: CSSProperties = {
    ...quoteLinkStyle,
    width: isMobile ? "100%" : undefined,
    marginLeft: isMobile ? 0 : quoteLinkStyle.marginLeft,
    padding: isMobile ? "0.78rem 0.95rem" : isTablet ? "0.75rem 0.95rem" : quoteLinkStyle.padding,
    fontSize: isMobile ? "0.66rem" : isTablet ? "0.68rem" : quoteLinkStyle.fontSize,
    textAlign: isMobile ? "center" : undefined,
  };

  function closeMobileMenu() {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  }

  function closeProductMenu() {
    setIsProductMenuOpen(false);
  }

  const productLinks = [
    { to: "/products#towel", label: "Towel" },
    { to: "/products#bed-lines", label: "Bed Lines" },
    { to: "/products#kitchen", label: "Kitchen" },
  ];

  return (
    <header style={headerStyle}>
      <div style={responsiveInnerStyle}>
        {isMobile ? (
          <>
            <div style={mobileHeaderRowStyle}>
              <NavLink to="/" style={responsiveBrandBlockStyle} end onClick={closeMobileMenu}>
                <span style={responsiveBrandMarkStyle} aria-hidden="true">
                  AH
                </span>
                <span style={brandCopyStyle}>
                  <span style={responsiveBrandNameStyle}>AliHamzaTraders</span>
                  <span style={responsiveBrandSubtitleStyle}>
                    International Textile Trading
                  </span>
                </span>
              </NavLink>

              <button
                type="button"
                style={menuButtonStyle}
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((current) => !current)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d={isMenuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {isMenuOpen ? (
              <nav style={mobileMenuPanelStyle}>
                <NavLink to="/" style={({ isActive }) => responsiveLinkStyle(isActive)} end onClick={closeMobileMenu}>
                  Home
                </NavLink>
                <NavLink to="/about" style={({ isActive }) => responsiveLinkStyle(isActive)} onClick={closeMobileMenu}>
                  About Us
                </NavLink>
                <NavLink to="/products" style={({ isActive }) => responsiveLinkStyle(isActive)} onClick={closeMobileMenu}>
                  Product
                </NavLink>
                {productLinks.map((productLink) => (
                  <NavLink
                    key={productLink.to}
                    to={productLink.to}
                    style={({ isActive }) => responsiveLinkStyle(isActive)}
                    onClick={closeMobileMenu}
                  >
                    {productLink.label}
                  </NavLink>
                ))}
              </nav>
            ) : null}
          </>
        ) : (
          <>
            <NavLink to="/" style={responsiveBrandBlockStyle} end>
              <span style={responsiveBrandMarkStyle} aria-hidden="true">
                AH
              </span>
              <span style={brandCopyStyle}>
                <span style={responsiveBrandNameStyle}>AliHamzaTraders</span>
                <span style={responsiveBrandSubtitleStyle}>
                  International Textile Trading
                </span>
              </span>
            </NavLink>

            <nav style={responsiveNavStyle}>
              <NavLink to="/" style={({ isActive }) => responsiveLinkStyle(isActive)} end>
                Home
              </NavLink>
              <NavLink to="/about" style={({ isActive }) => responsiveLinkStyle(isActive)}>
                About Us
              </NavLink>
              <div
                style={productMenuWrapStyle}
                onMouseEnter={() => setIsProductMenuOpen(true)}
                onMouseLeave={closeProductMenu}
              >
                <button
                  type="button"
                  style={{ ...productTriggerStyle, ...linkStyle(false), border: 0 }}
                  aria-haspopup="true"
                  aria-expanded={isProductMenuOpen}
                  onClick={() => setIsProductMenuOpen((current) => !current)}
                >
                  Product
                </button>
                {isProductMenuOpen ? (
                  <div style={desktopDropdownStyle}>
                    {productLinks.map((productLink) => (
                      <NavLink
                        key={productLink.to}
                        to={productLink.to}
                        style={dropdownLinkStyle}
                        onClick={closeProductMenu}
                      >
                        {productLink.label}
                      </NavLink>
                    ))}
                  </div>
                ) : null}
              </div>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
