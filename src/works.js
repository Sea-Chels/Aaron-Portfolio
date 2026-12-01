import { must } from './must';
import { covers } from './covers';

const images = import.meta.glob('./media/{canvases,illustrations,walls}/*.webp', {
  eager: true,
  import: 'default',
});

const art = (folder, file, alt) => ({
  src: must(images[`./media/${folder}/${file}.webp`], `image ${folder}/${file}.webp`),
  alt,
});

const illustration = (file, alt) => art('illustrations', file, alt);
const canvas = (file, alt) => art('canvases', file, alt);

// `cover` is the background the Works menu shows while this gallery's link is hovered or focused.
export const works = [
  {
    slug: 'wall',
    label: 'Walls',
    title: 'Selected Projects',
    cover: covers.walls,
    art: [],
  },
  {
    slug: 'illustration',
    label: 'Illustrations',
    title: 'Illustrations',
    cover: covers.illustrations,
    art: [
      illustration('weeknd-poster', 'The Weeknd "Dawn FM" poster: his face split by a swirling band of galaxy color'),
      illustration('tyler-poster', 'Tyler, the Creator "Flower Boy" poster: figure in a green cap curled up on a pink backdrop'),
      illustration('hello-mockup', 'Hand holding up a "Hello my name is" sticker over a graffiti pile'),
      illustration('vol-2-cards-2', 'Vol. 2 cards with a blue cartoon creature, laid on a yellow topographic background'),
      illustration('vol-2-cards-1', 'Rows of Vol. 2 cards with a blue cartoon creature on orange'),
      illustration('masked-self-portrait', 'Self-portrait: cartoon face with a cracked white mask on bright orange'),
      illustration('major-lazer-print', '"Blow a Kiss, Fire a Gun" print: tattooed arm and sneaker on hot pink'),
      illustration('the-line', '"The Line" character: melting ghost in a pink beanie throwing a peace sign'),
      illustration('atticus-poster-mockup', 'Atticus Lordsbane show poster pasted on a graffiti-covered wall'),
      illustration('big-johnnyk-cover', 'Big JohnnyK "One More Time" cover: golden hands around a photo collage'),
      illustration('1999-playlist', '"1999" playlist cover: woman seated among tropical flowers'),
      illustration('big-johnnyk-cd', 'Big JohnnyK "One More Time" CD case mockup'),
      illustration('self-reflection-poster', '"Self / Reflection Exhibition" poster curling on a purple background'),
      illustration('2phace-poster', '2Phace poster celebrating 20 years of folk and indie at Folk\'s Bar Latino'),
      illustration('svm-logo', 'Signature View Media logo: orange SVM letters with a drone'),
      illustration('self-reflection-flyer', '"Self/Reflection" geometric flyer on a pink background'),
      illustration('atticus-poster', 'Atticus Lordsbane show poster: halftone skull, Friday July 9th, $15'),
      illustration('beat-box', '"Beat Box" remix cover: graffiti lettering over a yellow car'),
      illustration('gengar', 'BTTR game cartridge with a grinning purple ghost on the label'),
      illustration('gundam', 'Gundam warm-up sketch in red, black and white'),
    ],
  },
  {
    slug: 'canvas',
    label: 'Canvases',
    title: 'Canvas',
    cover: covers.canvases,
    art: [
      canvas('canvas1', 'Artist painting an unfinished canvas hung on a fence'),
      canvas('canvas2', 'Artist painting an unfinished canvas on a wall'),
      canvas('canvas3', 'Painting of a skull with three hands coming from the top'),
      canvas('canvas4', 'Unfinished skull party painting, pink background filled in only'),
      canvas('canvas5', 'Progress of the unfinished skull party painting, goo is filled in'),
      canvas('canvas6', 'Skull party, finished, hung on a wall'),
      canvas('canvas7', 'Skull party, finished, pictured with the artist'),
      canvas('canvas8', 'Skull party, finished, up close'),
    ],
  },
];

export const workPath = (work) => `/works/${work.slug}`;

export const IDLE_COVER = 'idle';

// The Works menu's backgrounds: its idle cover plus one per gallery, keyed by slug.
export const worksMenuLayers = [
  { key: IDLE_COVER, cover: covers.worksMenu },
  ...works.map((work) => ({ key: work.slug, cover: work.cover })),
];
