import React from 'react';
import TopNav from './TopNav';
import { usePageTitle } from '../announce';
import { site, isExternal } from '../site';
import '../styles/contact.css';

const Contact = () => {
  usePageTitle('Contact');
  return (
    <div className="contact">
      <TopNav />
      <main>
        <div className="contact-content">
          <h1 className="contact-title">- CONTACT ME -</h1>
          <p>Connect with me on social media! I am open for Graphic Design, Mural, and Painting commissions!</p>
        </div>
        <div className="icon-container">
          {site.socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              className="icons"
              href={href}
              aria-label={label}
              {...(isExternal(href) ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <Icon />
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Contact;
