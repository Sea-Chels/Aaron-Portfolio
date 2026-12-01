import React from 'react';
import { coverStyle } from '../covers';

// Every cover is mounted up front as its own layer so hovering only cross-fades opacity:
// images are already loaded and fading works in every browser, in and out.
const CoverStack = ({ layers, activeKey }) => (
  <div className="cover-stack" aria-hidden="true">
    {layers.map(({ key, cover }) => (
      <div
        key={key}
        className={`cover cover-layer${key === activeKey ? ' is-active' : ''}`}
        style={coverStyle(cover)}
      />
    ))}
  </div>
);

export default CoverStack;
