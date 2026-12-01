import React, { useState } from 'react';
import { Link } from 'react-router';
import TopNav from './TopNav';
import { usePageTitle } from '../announce';
import CoverStack from './CoverStack';
import { covers } from '../covers';
import '../styles/home.css';

const layers = [
  { key: 'idle', cover: covers.home },
  { key: 'hover', cover: covers.homeHover },
];

const Home = () => {
  usePageTitle('Home');
  const [isHovered, setIsHovered] = useState(false);
  const show = (hovered) => () => setIsHovered(hovered);

  return (
    <div className="home-main-container">
      <CoverStack layers={layers} activeKey={isHovered ? 'hover' : 'idle'} />
      <TopNav />
      <main id="home-container">
        <h1 className="home-title">
          <Link
            to="/story"
            id="home-text"
            onMouseOver={show(true)}
            onMouseOut={show(false)}
            onFocus={show(true)}
            onBlur={show(false)}
          >
            <span className="home-text-label">SPUD MD</span>
          </Link>
        </h1>
      </main>
    </div>
  );
};

export default Home;
