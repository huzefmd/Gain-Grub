import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  jsonLd?: Record<string, any>;
}

const SEO = ({ title, description = "High-protein meals with full nutrition info.", path = "/", jsonLd }: SEOProps) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${title} | Gain Grub`;

    const setMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta("description", description);

    // Canonical
    let link = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    const origin = window.location.origin;
    link.setAttribute("href", `${origin}${path}`);

    // JSON-LD structured data
    let jsonScript = document.getElementById("structured-data-jsonld") as HTMLScriptElement | null;
    if (!jsonScript) {
      jsonScript = document.createElement("script");
      jsonScript.type = "application/ld+json";
      jsonScript.id = "structured-data-jsonld";
      document.head.appendChild(jsonScript);
    }
    jsonScript.text = JSON.stringify(jsonLd ?? {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Gain Grub',
      url: origin,
    });

    return () => {
      document.title = prevTitle;
    };
  }, [title, description, path, jsonLd]);

  return null;
};

export default SEO;
