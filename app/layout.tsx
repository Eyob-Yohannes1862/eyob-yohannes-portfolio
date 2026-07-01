import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: "Eyob Yohannes | Data Analyst - Power BI, SQL, Excel and Tableau",
    template: "%s | Eyob Yohannes"
  },
  description: siteConfig.description,
  openGraph: {
    title: "Eyob Yohannes | Data Analyst - Power BI, SQL, Excel and Tableau",
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    siteName: "Eyob Yohannes Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Eyob Yohannes | Data Analyst - Power BI, SQL, Excel and Tableau",
    description: siteConfig.description
  },
  alternates: {
    canonical: siteConfig.baseUrl
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        email: siteConfig.email,
        address: siteConfig.location,
        url: siteConfig.baseUrl,
        sameAs: [siteConfig.social.github, siteConfig.social.linkedin]
      },
      {
        "@type": "WebSite",
        name: "Eyob Yohannes Portfolio",
        url: siteConfig.baseUrl,
        description: siteConfig.description
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
