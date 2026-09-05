import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./styles.scss";

export const metadata = {
  title:
    "Veltrixair Privacy — Defensible Privacy Programs for Regulated Enterprises",
  description:
    "Privacy that holds up under scrutiny. Veltrixair Privacy designs, deploys and operates governance-grade privacy programs across DPDPA, KSA PDPL, UAE PDPL, and GDPR.",
  icons: {
    icon:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='none' stroke='%236B2FB5' stroke-width='2'/><circle cx='16' cy='16' r='6' fill='%236B2FB5'/></svg>",
  },
  verification: {
    google: "SrO3cqIppCUha_xo8UmvkI8Tn6ihRVKXzDKNRpxIpfY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
