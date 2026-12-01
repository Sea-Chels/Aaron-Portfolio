import React from 'react';
import TopNav from './TopNav';
import Gallery from './Gallery';
import Footer from './Footer';
import WorksMenu from './WorksMenu';
import { usePageTitle } from '../announce';
import comeBackLater from '../media/walls/come-back-later.webp';

const GalleryPage = ({ work }) => {
  usePageTitle(work.title);
  return (
    <>
      <div className="work-container">
        <TopNav />
        <main>
          <h1 className="work-title">{work.title}</h1>
          {work.art.length > 0 ? (
            <Gallery art={work.art} />
          ) : (
            <div className="coming-soon">
              <img src={comeBackLater} alt='Two older women spray painting the words "Come back later!" on a wall' />
            </div>
          )}
        </main>
        <Footer />
      </div>
      <WorksMenu />
    </>
  );
};

export default GalleryPage;
