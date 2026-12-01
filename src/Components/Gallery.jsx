import React from 'react';
import { Image } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { isActivationKey } from '../keys';

// antd 6 dropped the labelled hover cover that antd 5 showed by default; this restores it.
const previewCover = {
  cover: (
    <span className="artwork-cover">
      <EyeOutlined /> Preview
    </span>
  ),
};

// antd thumbnails only open on click; Enter/Space reuse that click so the preview opens on the same piece.
const openWithKeyboard = (event) => {
  if (!isActivationKey(event.key)) return;
  event.preventDefault();
  event.currentTarget.click();
};

const Gallery = ({ art }) => (
  <div className="art-content">
    <Image.PreviewGroup>
      {art.map((work) => (
        <Image
          key={work.src}
          className="artwork"
          src={work.src}
          alt={work.alt}
          preview={previewCover}
          role="button"
          tabIndex={0}
          aria-label={`Open preview: ${work.alt}`}
          onKeyDown={openWithKeyboard}
        />
      ))}
    </Image.PreviewGroup>
  </div>
);

export default Gallery;
