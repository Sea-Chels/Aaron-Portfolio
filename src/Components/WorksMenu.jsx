import React, { useState } from 'react';
import { Link } from 'react-router';
import TopNav from './TopNav';
import CoverStack from './CoverStack';
import { usePageTitle } from '../announce';
import { works, workPath, worksMenuLayers, IDLE_COVER } from '../works';
import '../styles/nav.css';

// Rendered as its own page at /works, and fixed behind each gallery so it is revealed after scrolling past the footer.
const WorksMenu = ({ isPage = false }) => {
  usePageTitle(isPage ? 'Works' : null);
  const [activeKey, setActiveKey] = useState(IDLE_COVER);
  const show = (key) => () => setActiveKey(key);

  return (
    <div className="works-menu">
      <CoverStack layers={worksMenuLayers} activeKey={activeKey} />
      <TopNav />
      {isPage && <h1 className="visually-hidden">Works</h1>}
      <nav className="works-menu-links" aria-label="Galleries">
        {works.map((work) => (
          <Link
            key={work.slug}
            to={workPath(work)}
            className="works-menu-item"
            onMouseOver={show(work.slug)}
            onMouseOut={show(IDLE_COVER)}
            onFocus={show(work.slug)}
            onBlur={show(IDLE_COVER)}
          >
            {work.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default WorksMenu;
