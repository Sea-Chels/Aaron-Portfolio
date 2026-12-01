import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';
import { works, workPath } from './works';

const renderAt = (path) => render(<App Router={MemoryRouter} routerProps={{ initialEntries: [path] }} />);

const pages = [
  { path: '/', heading: 'SPUD MD', title: 'Home · SPUD MD' },
  { path: '/works', heading: 'Works', title: 'Works · SPUD MD' },
  ...works.map((work) => ({ path: workPath(work), heading: work.title, title: `${work.title} · SPUD MD` })),
  { path: '/story', heading: '— STORY —', title: 'Story · SPUD MD' },
  { path: '/contact', heading: '- CONTACT ME -', title: 'Contact · SPUD MD' },
  { path: '/nope', heading: /page you requested does not exist/, title: 'Page not found · SPUD MD' },
];

describe('every page', () => {
  it.each(pages)('$path has exactly one h1, a page title and an announcement', ({ path, heading, title }) => {
    renderAt(path);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(heading);
    expect(document.title).toBe(title);
    expect(screen.getByRole('status')).toHaveTextContent(/page$/);
  });
});

describe('galleries', () => {
  it.each(works.filter((work) => work.art.length > 0))('$label shows every piece with alt text', (work) => {
    renderAt(workPath(work));
    const main = screen.getByRole('main');
    const thumbs = within(main).getAllByRole('button', { name: /^Open preview: / });
    expect(thumbs).toHaveLength(work.art.length);
    thumbs.forEach((thumb) => expect(thumb.querySelector('img.artwork').alt).toMatch(/\w{3,}/));
  });

  it('opens the preview on the piece chosen from the keyboard', async () => {
    const work = works.find((w) => w.art.length > 2);
    renderAt(workPath(work));
    const thumbs = within(screen.getByRole('main')).getAllByRole('button', { name: /^Open preview: / });
    fireEvent.keyDown(thumbs[2], { key: 'Enter' });
    expect(await screen.findByText(`3 / ${work.art.length}`)).toBeInTheDocument();
  });

  it('opens the preview on the clicked piece', async () => {
    const work = works.find((w) => w.art.length > 1);
    renderAt(workPath(work));
    const thumbs = within(screen.getByRole('main')).getAllByRole('button', { name: /^Open preview: / });
    fireEvent.click(thumbs[1]);
    expect(await screen.findByText(`2 / ${work.art.length}`)).toBeInTheDocument();
  });

  it('shows the come-back-later image for an empty gallery', () => {
    const empty = works.find((w) => w.art.length === 0);
    renderAt(workPath(empty));
    expect(screen.getByAltText(/come back later/i)).toBeInTheDocument();
  });
});

describe('contact links', () => {
  it('names every icon link and opens only web links in a new tab', () => {
    renderAt('/contact');
    const links = within(screen.getByRole('main')).getAllByRole('link');
    links.forEach((link) => {
      expect(link).toHaveAccessibleName();
      const external = link.getAttribute('href').startsWith('http');
      expect(link.getAttribute('target')).toBe(external ? '_blank' : null);
    });
  });

  it('uses one email address across the site', () => {
    renderAt('/story');
    const mailtos = [...document.querySelectorAll('a[href^="mailto:"]')].map((a) => a.getAttribute('href'));
    expect(new Set(mailtos).size).toBe(1);
  });
});

const activeCover = (root) => {
  const active = root.querySelectorAll('.cover-layer.is-active');
  expect(active).toHaveLength(1);
  return active[0].style.getPropertyValue('--cover-image');
};

describe('hover backgrounds', () => {
  it('cross-fades the Works menu to a gallery cover on focus and back on blur', () => {
    renderAt('/works');
    const menu = document.querySelector('.works-menu');
    const idle = activeCover(menu);
    const link = screen.getByRole('link', { name: works[0].label });
    fireEvent.focus(link);
    expect(activeCover(menu)).toBe(`url("${works[0].cover.image}")`);
    fireEvent.blur(link);
    expect(activeCover(menu)).toBe(idle);
  });

  it('cross-fades the home background when the title link is focused', () => {
    renderAt('/');
    const home = document.querySelector('.home-main-container');
    const idle = activeCover(home);
    fireEvent.focus(screen.getByRole('link', { name: 'SPUD MD' }));
    expect(activeCover(home)).not.toBe(idle);
  });
});
