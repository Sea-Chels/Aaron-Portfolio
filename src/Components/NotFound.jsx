import React from 'react';
import { Link } from 'react-router';
import { usePageTitle } from '../announce';
import notFound from '../media/not-found.webp';

const NotFound = () => {
  usePageTitle('Page not found');
  return (
    <main className="not-found">
      <img src={notFound} alt="Construction worker taping off a laptop showing Error 404" />
      <h1 className="not-found-title">Sorry, the page you requested does not exist.</h1>
      <Link to="/">Return to home</Link>
    </main>
  );
};

export default NotFound;
