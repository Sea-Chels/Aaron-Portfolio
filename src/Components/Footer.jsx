import React from 'react';
import { site, copyrightYears } from '../site';

const Footer = () => {
  const years = copyrightYears(site.firstYear, new Date().getFullYear());
  return (
    <footer className="footer-container">
      <div className="ft-contact">
        <div className="ft-contact-item">
          <h2 className="ft-label">Email</h2>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <p className="ft-contact-item ft-brand">~ SPUD MD ~</p>
        <div className="ft-contact-item">
          <h2 className="ft-label">Instagram</h2>
          <p>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              @{site.instagramHandle}
            </a>
          </p>
        </div>
      </div>
      <p>
        All contents of this website are the property of {site.name}. No part of this site, including all text and
        images, may be reproduced in any form without the prior written consent of {site.name}. All rights reserved ©{' '}
        {years} {site.name}.
      </p>
    </footer>
  );
};

export default Footer;
