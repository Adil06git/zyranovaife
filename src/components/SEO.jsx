import { useEffect } from 'react';

const DEFAULT_TITLE = 'ZyranovAI | AI Healthcare Innovation & Technology Solutions';
const DEFAULT_DESCRIPTION =
  'ZyranovAI is an emerging AI healthcare and technology startup developing intelligent healthcare concepts, software solutions and next-generation digital technologies.';

function setMetaTag(selector, attrName, attrValue, content) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function SEO({ title, description = DEFAULT_DESCRIPTION, image }) {
  useEffect(() => {
    const pageTitle = title ? `${title} | ZyranovAI` : DEFAULT_TITLE;
    document.title = pageTitle;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);

    if (image) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
    }
  }, [title, description, image]);

  return null;
}
