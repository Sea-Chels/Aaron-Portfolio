import { createContext, useContext, useEffect } from 'react';
import { must } from './must';
import { site } from './site';

export const AnnouncerContext = createContext(null);

export const pageTitle = (title) => (title ? `${title} · ${site.name.toUpperCase()}` : site.name.toUpperCase());

export const usePageTitle = (title) => {
  const announce = must(useContext(AnnouncerContext), 'AnnouncerProvider above usePageTitle');
  useEffect(() => {
    if (title === null) return;
    document.title = pageTitle(title);
    announce(`${title} page`);
  }, [title, announce]);
};
