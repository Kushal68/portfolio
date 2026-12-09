import "./globals.css";
import { site, contact } from "../data/content";

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} – ${site.role}`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} – ${site.role}`,
    description: `Selected projects, experience and contact details of ${site.name}, a software engineer.`,
  },
  twitter: { card: "summary_large_image", title: `${site.name} – ${site.role}`, description: site.description },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e9edf0",
};

const themeScript = `(function(){var t="light";try{var s=localStorage.getItem("theme");if(s==="dark"||s==="light")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t)})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  url: site.url + "/",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Gandaki College of Engineering and Science" },
  sameAs: [contact.github.href, contact.linkedin.href, contact.twitter.href],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,500&family=Instrument+Sans:wght@400;500;600&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
