import { InstagramOutlined, MailOutlined, LinkedinOutlined, BehanceSquareOutlined } from '@ant-design/icons';

const email = 'workwithspudmd@gmail.com';
const instagramHandle = 'spud_md';
const instagramUrl = `https://www.instagram.com/${instagramHandle}/`;

export const site = {
  name: 'Spud MD',
  firstYear: 2023,
  email,
  instagramHandle,
  instagramUrl,
  socials: [
    { label: 'Instagram', href: instagramUrl, Icon: InstagramOutlined },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aaron-henderson-894760164/', Icon: LinkedinOutlined },
    { label: 'Behance', href: 'https://www.behance.net/aaronhenderson97', Icon: BehanceSquareOutlined },
    { label: 'Email', href: `mailto:${email}`, Icon: MailOutlined },
  ],
};

export const isExternal = (href) => /^https?:/.test(href);

export const copyrightYears = (firstYear, currentYear) =>
  currentYear > firstYear ? `${firstYear}–${currentYear}` : `${firstYear}`;
