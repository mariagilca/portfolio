import React, {useEffect, useRef, useState} from 'react';
import {Shuffle} from '@phosphor-icons/react/dist/ssr/Shuffle';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// The first composition doubles as a sprite sheet for the other arrangements.
// Each row identifies the monochrome letters among the colour tiles.
const pattern = [
  '.........ROS.........',
  '.........ICL.........',
  '....DOCUMENTATION....',
  '.........GOT.........',
  '.........TRA.........',
];
const words = ['DOCUMENTATION', 'LANGUAGE', 'STRUCTURE', 'METADATA', 'TRANSLATION', 'MEANING'];
const columns = pattern[0].length;
const tiles = {};
[...pattern.join('')].forEach((letter, index) => {
  (tiles[letter] ??= []).push(index);
});

const alphabet = Object.keys(tiles).filter(letter => letter !== '.');

function shuffle(image, canvas, word) {
  const size = image.naturalWidth / columns;
  const context = canvas.getContext('2d');
  const start = Math.floor((columns - word.length) / 2);
  const pick = (items) => items[Math.floor(Math.random() * items.length)];

  pattern.forEach((row, y) => {
    [...row].forEach((letter, x) => {
      // Retain a black-and-ivory cross even as the middle word changes length.
      let key = letter;
      if (y === 2) key = word[x - start] || '.';
      else if (letter !== '.') key = pick(alphabet);
      const tile = pick(tiles[key]);
      const left = (tile % columns) * size;
      const top = Math.floor(tile / columns) * size;
      context.drawImage(image, left, top, size, size, x * size, y * size, size, size);
    });
  });
}

export function Tapestry() {
  const canvas = useRef(null);
  const original = useRef(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const src = useBaseUrl('/img/letters.webp');

  // On a static build the picture can finish loading before React attaches onLoad.
  useEffect(() => {
    if (original.current.naturalWidth) setReady(true);
  }, []);

  function rearrange() {
    const next = (index + 1) % words.length;
    if (next !== 0) shuffle(original.current, canvas.current, words[next]);
    setIndex(next);
  }

  return (
    <figure className={styles.figure}>
      <div
        className={styles.window}
        role="img"
        aria-label={`Embroidered letters framing the word ${words[index].toLowerCase()} in black and ivory`}>
        <img
          ref={original}
          src={src}
          alt=""
          width="2058"
          height="490"
          fetchPriority="high"
          onLoad={() => setReady(true)}
        />
        <canvas ref={canvas} width="2058" height="490" hidden={index === 0} />
      </div>
      <figcaption className={styles.caption}>
        <span>After Alighiero Boetti</span>
        <span className="sr-only" aria-live="polite">{words[index].toLowerCase()}</span>
        <button type="button" onClick={rearrange} disabled={!ready}>
          <Shuffle size={17} aria-hidden="true" /> Shuffle
        </button>
      </figcaption>
    </figure>
  );
}

// Zero-based positions of the coloured initials in the same embroidery.
const initials = {M: [1, 0], G: [18, 4], D: [0, 4], P: [2, 3]};

export function Initial({letter}) {
  const src = useBaseUrl('/img/letters.webp');
  const [x, y] = initials[letter];
  return (
    <span
      aria-hidden="true"
      className={styles.initial}
      style={{
        backgroundImage: `url("${src}")`,
        backgroundPosition: `${x * 100 / (columns - 1)}% ${y * 100 / (pattern.length - 1)}%`,
      }}
    />
  );
}
