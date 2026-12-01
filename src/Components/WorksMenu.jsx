import React, { useState } from 'react';
import { Link } from 'react-router';
import TopNav from './TopNav';
import { usePageTitle } from '../announce';
import { works, workPath, coverFor } from '../works';
import { covers, coverStyle } from '../covers';
import '../styles/nav.css';

// Rendered as its own page at /works, and fixed behind each gallery so it is revealed after scrolling past the footer.
const WorksMenu = ({ isPage = false }) => {
  usePageTitle(isPage ? 'Works' : null);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const hoveredCover = coverFor(hoveredSlug);
  const show = (slug) => () => setHoveredSlug(slug);

  return (
    <div
      className={`works-menu cover${hoveredCover ? ' is-hovered' : ''}`}
      style={coverStyle(hoveredCover ?? covers.worksMenu)}
    >
      <TopNav />
      {isPage && <h1 className="visually-hidden">Works</h1>}
      <nav className="works-menu-links" aria-label="Galleries">
        {works.map((work) => (
          <Link
            key={work.slug}
            to={workPath(work)}
            className="works-menu-item"
            onMouseOver={show(work.slug)}
            onMouseOut={show(null)}
            onFocus={show(work.slug)}
            onBlur={show(null)}
          >
            {work.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default WorksMenu;
