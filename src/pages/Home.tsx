import { CSSProperties, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Layout from "../components/Layout";

const slides = [
  {
    title: "Welcome To AliHamza",
    highlight: "Traders",
    description:
      "For more than 45 years, Ali Hamza Traders has supported textile buyers with dependable manufacturing, trading, and sourcing.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "The Possibilities",
    highlight: "Endless",
    description:
      "From hospitality supply to daily-use towel ranges, our product lines are built for steady quality and practical business use.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Wear Your Best",
    highlight: "Moments",
    description:
      "We coordinate towels, textile sourcing, and order support with attention to consistency, timing, and customer requirements.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80",
  },
];

const sliderStyle: CSSProperties = {
  position: "relative",
  minHeight: "440px",
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: "-2rem",
  borderRadius: "0",
  overflow: "hidden",
  backgroundColor: "#111111",
  boxShadow: "0 24px 70px rgba(0, 0, 0, 0.18)",
};

const imageStyle = (image: string): CSSProperties => ({
  position: "absolute",
  inset: 0,
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.46), rgba(0, 0, 0, 0.46)), url(${image})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  transition: "opacity 700ms ease",
});

const overlayContentStyle: CSSProperties = {
  position: "relative",
  zIndex: 2,
  minHeight: "440px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "4rem 5rem",
};

const heroTextWrapStyle: CSSProperties = {
  maxWidth: "900px",
  color: "#ffffff",
};

const heroHeadingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2.6rem, 5vw, 4.7rem)",
  fontWeight: 300,
  lineHeight: 1.06,
};

const heroHighlightStyle: CSSProperties = {
  fontWeight: 800,
};

const heroDescriptionStyle: CSSProperties = {
  maxWidth: "940px",
  margin: "1.5rem auto 0",
  fontSize: "clamp(1rem, 1.5vw, 1.18rem)",
  lineHeight: 1.5,
};

const heroButtonStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "2.25rem",
  minWidth: "138px",
  padding: "0.95rem 1.4rem",
  borderRadius: "4px",
  background: "#bb3838ff",
  color: "#ffffff",
  textDecoration: "none",
  fontSize: "1.05rem",
  fontWeight: 500,
};

const arrowBaseStyle: CSSProperties = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 3,
  width: "44px",
  height: "44px",
  border: 0,
  borderRadius: "999px",
  background: "rgba(255, 255, 255, 0.08)",
  color: "#ffffff",
  fontSize: "2.4rem",
  lineHeight: 1,
  cursor: "pointer",
};

const leftArrowStyle: CSSProperties = {
  ...arrowBaseStyle,
  left: "14px",
};

const rightArrowStyle: CSSProperties = {
  ...arrowBaseStyle,
  right: "14px",
};

const legacySectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: 0,
  background: "#0a0a0a",
  color: "#ffffff",
  overflow: "hidden",
  boxShadow: "0 24px 70px rgba(0, 0, 0, 0.16)",
};

const legacyTopStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "2rem",
  padding: "0 2rem 2rem",
  alignItems: "center",
};

const legacyImageFrameStyle: CSSProperties = {
  position: "relative",
  padding: "0.7rem",
  background: "linear-gradient(135deg, #de2630 0%, transparent 0%)",
  minHeight: "320px",
};

const legacyAccentStyle: CSSProperties = {
  position: "absolute",
  left: "0",
  top: "0",
  width: "96px",
  height: "8px",
  background: "#e3222d",
};

const legacyAccentVerticalStyle: CSSProperties = {
  position: "absolute",
  left: "0",
  top: "0",
  width: "8px",
  height: "100px",
  background: "#e3222d",
};

const legacyAccentBottomStyle: CSSProperties = {
  position: "absolute",
  left: "0",
  bottom: "0",
  width: "86px",
  height: "8px",
  background: "#e3222d",
};

const legacyImageStyle: CSSProperties = {
  display: "block",
  width: "100%",
  height: "100%",
  minHeight: "320px",
  objectFit: "cover",
  filter: "grayscale(100%)",
};

const legacyContentStyle: CSSProperties = {
  maxWidth: "560px",
};

const legacyHeadingStyle: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2rem, 4vw, 3.2rem)",
  lineHeight: 1.08,
  fontWeight: 700,
};

const legacyHighlightStyle: CSSProperties = {
  color: "#e53935",
};

const legacyParagraphStyle: CSSProperties = {
  margin: "1rem 0 0",
  color: "#d2d2d2",
  fontSize: "0.98rem",
  lineHeight: 1.6,
};

const legacyButtonStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "1.5rem",
  padding: "0.8rem 1.2rem",
  borderRadius: "4px",
  background: "#d7262f",
  color: "#ffffff",
  textDecoration: "none",
  fontWeight: 700,
  fontSize: "0.9rem",
  textTransform: "uppercase",
};

const legacyPointWrapStyle: CSSProperties = {
  marginTop: "1.5rem",
};

const legacyPointTitleStyle: CSSProperties = {
  margin: 0,
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1rem",
};

const legacyPointTextStyle: CSSProperties = {
  margin: "0.4rem 0 0",
  color: "#c8c8c8",
  fontSize: "0.92rem",
  lineHeight: 1.5,
};

const statsWrapStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: "1rem",
  padding: "1.5rem 2rem 2rem",
  background: "#2b2b2b",
};

const statItemStyle: CSSProperties = {
  width: "132px",
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
};

const statCircleStyle: CSSProperties = {
  width: "132px",
  height: "132px",
  margin: "0 auto",
  borderRadius: "999px",
  border: "6px solid #de2630",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
  textAlign: "center",
};

const statNumberStyle: CSSProperties = {
  fontSize: "2rem",
  fontWeight: 800,
  lineHeight: 1,
};

const statLabelStyle: CSSProperties = {
  marginTop: "0.45rem",
  fontSize: "0.88rem",
  letterSpacing: "0.04em",
};

const statIconStyle: CSSProperties = {
  width: "34px",
  height: "34px",
  marginTop: "1rem",
  color: "#de2630",
};

const statIconLabelStyle: CSSProperties = {
  marginTop: "0.5rem",
  color: "#ffffff",
  fontSize: "0.9rem",
  letterSpacing: "0.04em",
};

const productsSectionStyle: CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: 0,
  // minHeight: "100vh",
  padding: 0,
  background: "#ffffff",
  borderRadius: "0",
  boxShadow: "0 18px 50px rgba(84, 67, 41, 0.1)",
};

const productsInnerStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  padding: "2rem 1rem",
};

const productsHeadingStyle: CSSProperties = {
  margin: "0 0 1.5rem",
  textAlign: "center",
  color: "#c62828",
  fontSize: "clamp(2rem, 3vw, 2.5rem)",
  fontWeight: 800,
};

const productsGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: "0.75rem",
};

const productCardStyle: CSSProperties = {
  background: "#ffffff",
  borderRadius: "6px",
  border: "1px solid #dddddd",
  boxShadow: "0 8px 22px rgba(0, 0, 0, 0.1)",
  overflow: "hidden",
};

const productImageStyle: CSSProperties = {
  display: "block",
  width: "100%",
  height: "210px",
  objectFit: "cover",
};

const productBodyStyle: CSSProperties = {
  padding: "0.9rem 0.9rem 1rem",
  textAlign: "center",
};

const productTitleStyle: CSSProperties = {
  margin: "0 0 0.85rem",
  color: "#202020",
  fontSize: "1.2rem",
  fontWeight: 700,
};

const productButtonStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "0.65rem 1rem",
  minWidth: "112px",
  borderRadius: "4px",
  background: "#d7262f",
  color: "#ffffff",
  textDecoration: "none",
  fontWeight: 700,
  fontSize: "0.88rem",
};

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [screenWidth, setScreenWidth] = useState(() => window.innerWidth);

  const isMobile = screenWidth < 640;
  const isTablet = screenWidth >= 640 && screenWidth < 1024;
  const isCompactDesktop = screenWidth >= 1024 && screenWidth < 1280;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    function handleResize() {
      setScreenWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function showPreviousSlide() {
    setActiveSlide(
      (currentSlide) => (currentSlide - 1 + slides.length) % slides.length,
    );
  }

  function showNextSlide() {
    setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
  }

  const responsiveSliderStyle: CSSProperties = {
    ...sliderStyle,
    minHeight: isMobile ? "300px" : isTablet ? "360px" : sliderStyle.minHeight,
  };

  const responsiveOverlayContentStyle: CSSProperties = {
    ...overlayContentStyle,
    minHeight: isMobile
      ? "300px"
      : isTablet
        ? "360px"
        : overlayContentStyle.minHeight,
    padding: isMobile
      ? "2rem 3.5rem"
      : isTablet
        ? "3rem 4rem"
        : overlayContentStyle.padding,
  };

  const responsiveHeroHeadingStyle: CSSProperties = {
    ...heroHeadingStyle,
    fontSize: isMobile
      ? "clamp(2rem, 9vw, 3rem)"
      : isTablet
        ? "clamp(2.3rem, 6vw, 3.8rem)"
        : heroHeadingStyle.fontSize,
  };

  const responsiveHeroDescriptionStyle: CSSProperties = {
    ...heroDescriptionStyle,
    margin: isMobile ? "1rem auto 0" : heroDescriptionStyle.margin,
    fontSize: isMobile ? "1rem" : heroDescriptionStyle.fontSize,
    lineHeight: isMobile ? 1.4 : heroDescriptionStyle.lineHeight,
  };

  const responsiveHeroButtonStyle: CSSProperties = {
    ...heroButtonStyle,
    marginTop: isMobile ? "1.4rem" : heroButtonStyle.marginTop,
    minWidth: isMobile ? "124px" : heroButtonStyle.minWidth,
    padding: isMobile ? "0.8rem 1.15rem" : heroButtonStyle.padding,
    fontSize: isMobile ? "0.95rem" : heroButtonStyle.fontSize,
  };

  const responsiveLeftArrowStyle: CSSProperties = {
    ...leftArrowStyle,
    width: isMobile ? "38px" : leftArrowStyle.width,
    height: isMobile ? "38px" : leftArrowStyle.height,
    fontSize: isMobile ? "2rem" : leftArrowStyle.fontSize,
    left: isMobile ? "8px" : leftArrowStyle.left,
  };

  const responsiveRightArrowStyle: CSSProperties = {
    ...rightArrowStyle,
    width: isMobile ? "38px" : rightArrowStyle.width,
    height: isMobile ? "38px" : rightArrowStyle.height,
    fontSize: isMobile ? "2rem" : rightArrowStyle.fontSize,
    right: isMobile ? "8px" : rightArrowStyle.right,
  };

  const responsiveLegacyTopStyle: CSSProperties = {
    ...legacyTopStyle,
    gridTemplateColumns: isMobile ? "1fr" : legacyTopStyle.gridTemplateColumns,
    gap: isMobile ? "1.25rem" : isTablet ? "1.5rem" : legacyTopStyle.gap,
    padding: isMobile
      ? "0 1rem 1.5rem"
      : isTablet
        ? "0 1.25rem 1.75rem"
        : legacyTopStyle.padding,
  };

  const responsiveLegacyImageFrameStyle: CSSProperties = {
    ...legacyImageFrameStyle,
    minHeight: isMobile
      ? "240px"
      : isTablet
        ? "280px"
        : legacyImageFrameStyle.minHeight,
  };

  const responsiveLegacyImageStyle: CSSProperties = {
    ...legacyImageStyle,
    minHeight: isMobile
      ? "240px"
      : isTablet
        ? "280px"
        : legacyImageStyle.minHeight,
  };

  const responsiveLegacyContentStyle: CSSProperties = {
    ...legacyContentStyle,
    maxWidth: isMobile ? "100%" : legacyContentStyle.maxWidth,
  };

  const responsiveLegacyHeadingStyle: CSSProperties = {
    ...legacyHeadingStyle,
    fontSize: isMobile
      ? "clamp(1.65rem, 8vw, 2.3rem)"
      : legacyHeadingStyle.fontSize,
  };

  const responsiveStatsWrapStyle: CSSProperties = {
    ...statsWrapStyle,
    gridTemplateColumns: isMobile
      ? "repeat(2, minmax(120px, 1fr))"
      : statsWrapStyle.gridTemplateColumns,
    gap: isMobile ? "1.25rem 0.75rem" : statsWrapStyle.gap,
    padding: isMobile
      ? "1.25rem 1rem 1.5rem"
      : isTablet
        ? "1.5rem 1.25rem 1.75rem"
        : statsWrapStyle.padding,
  };

  const responsiveStatItemStyle: CSSProperties = {
    ...statItemStyle,
    width: isMobile ? "118px" : statItemStyle.width,
  };

  const responsiveStatCircleStyle: CSSProperties = {
    ...statCircleStyle,
    width: isMobile ? "118px" : statCircleStyle.width,
    height: isMobile ? "118px" : statCircleStyle.height,
  };

  const responsiveStatNumberStyle: CSSProperties = {
    ...statNumberStyle,
    fontSize: isMobile ? "1.65rem" : statNumberStyle.fontSize,
  };

  const responsiveProductsSectionStyle: CSSProperties = {
    ...productsSectionStyle,
  };

  const responsiveProductsInnerStyle: CSSProperties = {
    ...productsInnerStyle,
    padding: isMobile
      ? "0 0.75rem"
      : isTablet
        ? "0 1rem"
        : isCompactDesktop
          ? "0 0.75rem"
          : productsInnerStyle.padding,
  };

  const responsiveProductsGridStyle: CSSProperties = {
    ...productsGridStyle,
    gridTemplateColumns: isMobile
      ? "1fr"
      : isTablet
        ? "repeat(2, minmax(0, 1fr))"
        : isCompactDesktop
          ? "repeat(2, minmax(0, 1fr))"
          : productsGridStyle.gridTemplateColumns,
    gap: isMobile ? "0.75rem" : isTablet ? "0.85rem" : productsGridStyle.gap,
  };

  const responsiveProductImageStyle: CSSProperties = {
    ...productImageStyle,
    height: isMobile ? "190px" : isTablet ? "200px" : productImageStyle.height,
  };

  const responsiveProductTitleStyle: CSSProperties = {
    ...productTitleStyle,
    fontSize: isMobile ? "1.05rem" : productTitleStyle.fontSize,
  };

  function renderStatIcon(
    icon: "clients" | "contracts" | "years" | "countries",
  ) {
    if (icon === "clients") {
      return (
        <svg viewBox="0 0 48 48" style={statIconStyle} aria-hidden="true">
          <circle
            cx="15"
            cy="16"
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="12"
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle
            cx="33"
            cy="16"
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M8 34c0-4 3-7 7-7s7 3 7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M17 36c0-5 3-9 7-9s7 4 7 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M26 34c0-4 3-7 7-7s7 3 7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    if (icon === "contracts") {
      return (
        <svg viewBox="0 0 48 48" style={statIconStyle} aria-hidden="true">
          <path
            d="M14 7h15l7 7v25H14z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M29 7v7h7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M19 22h12M19 28h12M19 34h8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    if (icon === "years") {
      return (
        <svg viewBox="0 0 48 48" style={statIconStyle} aria-hidden="true">
          <path
            d="M12 12l24 24M36 12L12 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M17 10l6 6-4 4-6-6zM31 28l6 6-4 4-6-6z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 48 48" style={statIconStyle} aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M10 24h28M24 10c4 4 6 9 6 14s-2 10-6 14c-4-4-6-9-6-14s2-10 6-14z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  return (
    <Layout>
      <section style={responsiveSliderStyle}>
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            style={{
              ...imageStyle(slide.image),
              opacity: activeSlide === index ? 1 : 0,
            }}
          />
        ))}

        <button
          type="button"
          style={responsiveLeftArrowStyle}
          onClick={showPreviousSlide}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          type="button"
          style={responsiveRightArrowStyle}
          onClick={showNextSlide}
          aria-label="Next slide"
        >
          ›
        </button>

        <div style={responsiveOverlayContentStyle}>
          <div style={heroTextWrapStyle}>
            <h2 style={responsiveHeroHeadingStyle}>
              {slides[activeSlide].title}{" "}
              <span style={heroHighlightStyle}>
                {slides[activeSlide].highlight}
              </span>
            </h2>
            <p style={responsiveHeroDescriptionStyle}>
              {slides[activeSlide].description}
            </p>
            <NavLink to="/about" style={responsiveHeroButtonStyle}>
              More Details
            </NavLink>
          </div>
        </div>
      </section>

      <section style={legacySectionStyle}>
        <div style={responsiveLegacyTopStyle}>
          <div style={responsiveLegacyImageFrameStyle}>
            <span style={legacyAccentStyle} />
            <span style={legacyAccentVerticalStyle} />
            <span style={legacyAccentBottomStyle} />
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
              alt="Ali Hamza Traders team"
              style={responsiveLegacyImageStyle}
            />
          </div>

          <div style={responsiveLegacyContentStyle}>
            <h2 style={responsiveLegacyHeadingStyle}>
              <span style={legacyHighlightStyle}>AliHamzaTraders:</span> A
              Legacy of Sourcing Expertise
            </h2>
            <p style={legacyParagraphStyle}>
              We bring textile trading experience built around practical
              sourcing, dependable supply relationships, and responsive support
              for buyers across local and international markets.
            </p>
            <p style={legacyParagraphStyle}>
              Our commitment to quality, reliability, and clear coordination
              helps businesses source towel and textile products with
              confidence.
            </p>
            <NavLink to="/about" style={legacyButtonStyle}>
              Our Journey
            </NavLink>

            <div style={legacyPointWrapStyle}>
              <p style={legacyPointTitleStyle}>Quality Guarantee</p>
              <p style={legacyPointTextStyle}>
                We focus on stable supply, verified standards, and service that
                supports long-term business relationships.
              </p>
            </div>
          </div>
        </div>

        <div style={responsiveStatsWrapStyle}>
          <div style={responsiveStatItemStyle}>
            <div style={responsiveStatCircleStyle}>
              <span style={responsiveStatNumberStyle}>1,500+</span>
              <span style={statLabelStyle}>CLIENTS</span>
            </div>
            {renderStatIcon("clients")}
            <span style={statIconLabelStyle}>CLIENTS</span>
          </div>
          <div style={responsiveStatItemStyle}>
            <div style={responsiveStatCircleStyle}>
              <span style={responsiveStatNumberStyle}>750+</span>
              <span style={statLabelStyle}>CONTRACTS</span>
            </div>
            {renderStatIcon("contracts")}
            <span style={statIconLabelStyle}>CONTRACTS</span>
          </div>
          <div style={responsiveStatItemStyle}>
            <div style={responsiveStatCircleStyle}>
              <span style={responsiveStatNumberStyle}>20+</span>
              <span style={statLabelStyle}>YEARS EXP</span>
            </div>
            {renderStatIcon("years")}
            <span style={statIconLabelStyle}>YEARS EXP</span>
          </div>
          <div style={responsiveStatItemStyle}>
            <div style={responsiveStatCircleStyle}>
              <span style={responsiveStatNumberStyle}>50+</span>
              <span style={statLabelStyle}>COUNTRIES</span>
            </div>
            {renderStatIcon("countries")}
            <span style={statIconLabelStyle}>COUNTRIES</span>
          </div>
        </div>
      </section>

      <section style={responsiveProductsSectionStyle}>
        <div style={responsiveProductsInnerStyle}>
          <h2 style={productsHeadingStyle}>Our Signature Products</h2>

          <div style={responsiveProductsGridStyle}>
            <article style={productCardStyle}>
              <img
                src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80"
                alt="Luxury Cotton Towel Sets"
                style={responsiveProductImageStyle}
              />
              <div style={productBodyStyle}>
                <h3 style={responsiveProductTitleStyle}>
                  Luxury Cotton Towel Sets
                </h3>
                <NavLink to="/products" style={productButtonStyle}>
                  Product Now
                </NavLink>
              </div>
            </article>

            <article style={productCardStyle}>
              <img
                src="https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=900&q=80"
                alt="Microfiber Quick-Dry"
                style={responsiveProductImageStyle}
              />
              <div style={productBodyStyle}>
                <h3 style={responsiveProductTitleStyle}>
                  Microfiber Quick-Dry
                </h3>
                <NavLink to="/products" style={productButtonStyle}>
                  Product Now
                </NavLink>
              </div>
            </article>

            <article style={productCardStyle}>
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80"
                alt="Organic Bamboo Weave"
                style={responsiveProductImageStyle}
              />
              <div style={productBodyStyle}>
                <h3 style={responsiveProductTitleStyle}>
                  Organic Bamboo Weave
                </h3>
                <NavLink to="/products" style={productButtonStyle}>
                  Product Now
                </NavLink>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
