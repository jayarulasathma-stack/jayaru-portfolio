import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://jayarulasathma.it.com';
const OG_IMAGE = `${BASE_URL}/assets/jayaru-portrait.png`;

const pageMeta = {
  '/': {
    title: 'Jayaru Lasathma | Digital Creative & Web Developer — Sri Lanka',
    description:
      'Jayaru Lasathma (Jayaru) is a Digital Creative and Web Developer based in Kalutara, Sri Lanka. Specializing in React, Tailwind CSS, 3D Design, Game Development, and immersive digital experiences.',
    keywords:
      'Jayaru Lasathma, jayaru lasathma, Jayarulasathma, Jayaru, Web Developer Sri Lanka, Digital Creative, React Developer, 3D Designer, Game Developer, Kalutara, Portfolio, Frontend Developer',
  },
  '/about': {
    title: 'About Jayaru Lasathma | Digital Creative & Web Developer',
    description:
      'Learn about Jayaru Lasathma (Jayaru) — a multidisciplinary Digital Creative and Web Developer from Kalutara, Sri Lanka, with experience in web development, game development, 3D design, and AI.',
    keywords:
      'About Jayaru Lasathma, Jayaru Lasathma, Jayarulasathma, Web Developer, Game Developer, 3D Designer, Sri Lanka, Nevucore, Immersive Futures 2026, American Center',
  },
  '/projects': {
    title: 'Projects | Jayaru Lasathma — Digital Creative & Web Developer',
    description:
      'Explore Jayaru Lasathma\'s portfolio of web development, 3D design, and game development projects. Innovative digital experiences crafted with React, Three.js, and modern web technologies.',
    keywords:
      'Jayaru Lasathma Projects, Jayaru Projects, Web Development Portfolio, 3D Design Projects, Game Development, React Projects, Sri Lanka Developer Portfolio',
  },
  '/articles': {
    title: 'Articles & News | Jayaru Lasathma — Digital Creative',
    description:
      'Insights, tutorials, and thoughts on web development, 3D design, game development, AI, and the future of digital creativity by Jayaru Lasathma.',
    keywords:
      'Jayaru Lasathma Articles, Jayaru Blog, Web Development Blog, 3D Design Tips, Game Development Insights, AI, Spatial Computing, Sri Lanka Developer',
  },
  '/contact': {
    title: 'Contact Jayaru Lasathma | Hire a Web Developer & Digital Creative',
    description:
      'Get in touch with Jayaru Lasathma for web development projects, 3D design, game development, or creative collaborations. Based in Kalutara, Sri Lanka. Available for freelance work.',
    keywords:
      'Contact Jayaru Lasathma, Hire Web Developer Sri Lanka, Freelance Developer, React Developer, 3D Designer for Hire, Digital Creative Sri Lanka',
  },
};

function setMeta(property, content, isOg = false) {
  const selector = isOg
    ? `meta[property="${property}"]`
    : `meta[name="${property}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (isOg) el.setAttribute('property', property);
    else el.setAttribute('name', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta[pathname] || pageMeta['/'];
    const canonicalUrl = `${BASE_URL}${pathname === '/' ? '' : pathname}`;

    // Title
    document.title = meta.title;

    // Basic meta
    setMeta('description', meta.description);
    setMeta('keywords', meta.keywords);
    setMeta('author', 'Jayarulasathma');
    setMeta('robots', 'index, follow');

    // Canonical
    setLink('canonical', canonicalUrl);

    // Open Graph
    setMeta('og:type', 'website', true);
    setMeta('og:url', canonicalUrl, true);
    setMeta('og:title', meta.title, true);
    setMeta('og:description', meta.description, true);
    setMeta('og:image', OG_IMAGE, true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '630', true);
    setMeta('og:site_name', 'Jayaru Portfolio', true);
    setMeta('og:locale', 'en_US', true);

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', meta.title);
    setMeta('twitter:description', meta.description);
    setMeta('twitter:image', OG_IMAGE);
    setMeta('twitter:creator', '@jayarulasathma');

    // Theme color
    setMeta('theme-color', '#111113');
  }, [pathname]);

  return null;
}
