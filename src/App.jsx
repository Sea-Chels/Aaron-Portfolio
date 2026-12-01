import React from 'react';
import { HashRouter, Routes, Route } from 'react-router';
import Home from './Components/Home';
import WorksMenu from './Components/WorksMenu';
import GalleryPage from './Components/GalleryPage';
import Story from './Components/Story';
import Contact from './Components/Contact';
import NotFound from './Components/NotFound';
import { AnnouncerProvider } from './Components/Announcer';
import ScrollToTop from './Components/ScrollToTop';
import { works, workPath } from './works';

const App = ({ Router = HashRouter, routerProps = {} }) => (
  <AnnouncerProvider>
    <Router {...routerProps}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<WorksMenu isPage />} />
        {works.map((work) => (
          <Route key={work.slug} path={workPath(work)} element={<GalleryPage work={work} />} />
        ))}
        <Route path="/story" element={<Story />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  </AnnouncerProvider>
);

export default App;
