import { channel, organizationId } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export function PageData({ path, title, type = "WebPage" }: { path: string; title: string; type?: string }) {
  const url = siteConfig.url + path;
  const organization = {
    "@type": "Organization", "@id": organizationId, name: siteConfig.name,
    url: siteConfig.url, logo: siteConfig.url + "/krajina-tour-logo.webp",
    email: siteConfig.infoEmail, telephone: "+38751891193", sameAs: [channel],
    founder: { "@type": "Person", name: "Igor Kelečević" },
    address: { "@type": "PostalAddress", streetAddress: "Kolubarska 13", postalCode: "78000", addressLocality: "Banja Luka", addressCountry: "BA" },
  };
  const graph = [
    { "@type": type, "@id": url + "#stranica", name: title, url, publisher: { "@id": organizationId } },
    ...(path === "/" ? [organization] : [{
      "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Početna", item: siteConfig.url + "/" },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    }]),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}
