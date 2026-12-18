import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Syllio — The Student & Teacher OS",
    template: "%s | Syllio",
  },
  description:
    "Syllio helps students scan syllabi with AI to auto-populate their calendar, and helps teachers build polished syllabi in minutes. One app. Zero spreadsheets.",
  metadataBase: new URL("https://www.syllioai.com"),
  applicationName: "Syllio",
  openGraph: {
    type: "website",
    siteName: "Syllio",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0714" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Syllio",
  url: "https://www.syllioai.com",
  description:
    "AI-powered student and teacher OS. Students scan syllabi to auto-import deadlines; teachers build syllabi and lesson plans in minutes.",
};

const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Syllio",
  url: "https://www.syllioai.com",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
        {children}
      </body>
    </html>
  );
}
