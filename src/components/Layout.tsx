import { CSSProperties, ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

type LayoutProps = {
  children: ReactNode;
};

const shellStyle: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
};

const contentStyle: CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  flex: 1,
  padding: "2rem 0 0",
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div style={shellStyle}>
      <Header />
      <main style={contentStyle}>{children}</main>
      <Footer />
    </div>
  );
}
