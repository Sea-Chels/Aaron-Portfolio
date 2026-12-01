import goldBrushstrokes from './media/covers/gold-brushstrokes.jpg';
import mainCover from './media/covers/main-cover.webp';
import wallsCover from './media/covers/walls.jpg';
import illustrationsCover from './media/covers/illustrations.jpg';
import canvasesCover from './media/covers/canvases.jpg';
import profilePhoto from './media/profile-photo.webp';

// `overlay` names an --overlay-* token from tokens.css, or null for the bare image.
// `fit: 'cover'` scales a composed image to fill the screen around its `focus` point; the rest show at native size
// from the top-left.
export const covers = {
  home: { image: goldBrushstrokes, overlay: 'shade' },
  // His face sits ~13% from the image's left edge; anchoring there keeps it in view on narrow screens.
  homeHover: { image: mainCover, overlay: 'shade', fit: 'cover', focus: '15% center' },
  worksMenu: { image: goldBrushstrokes, overlay: 'warm' },
  walls: { image: wallsCover, overlay: 'shade' },
  illustrations: { image: illustrationsCover, overlay: null },
  canvases: { image: canvasesCover, overlay: 'shade' },
  story: { image: profilePhoto, overlay: 'leaf' },
};

export const coverStyle = ({ image, overlay, fit, focus = 'center' }) => ({
  '--cover-image': `url("${image}")`,
  '--cover-overlay': overlay ? `var(--overlay-${overlay})` : 'none',
  ...(fit === 'cover' && { '--cover-size': 'cover', '--cover-position': focus }),
});
