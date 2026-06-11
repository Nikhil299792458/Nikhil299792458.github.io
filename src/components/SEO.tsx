import { useEffect } from "react";

type SEOProps = {
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
};

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

export default function SEO({ title, description, jsonLd }: SEOProps) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);

    const existing = document.getElementById("person-jsonld");
    existing?.remove();

    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "person-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById("person-jsonld")?.remove();
    };
  }, [title, description, jsonLd]);

  return null;
}
