import Reveal from 'reveal.js';
import Markdown from 'reveal.js/plugin/markdown/markdown.esm.js';
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';

import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white.css';
import 'reveal.js/plugin/highlight/monokai.css';
import './index.css';

import slides from './slides';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const slidesRoot = document.querySelector('.slides');

  if (!slidesRoot) {
    throw new Error('Reveal root not found');
  }

  console.log('Slides content:', slides.substring(0, 100));
  slidesRoot.innerHTML = slides;
  console.log('Slides inserted into DOM');

  const deck = new Reveal({
    hash: true,
    transition: 'slide',
    backgroundTransition: 'fade',
    slideNumber: true,
    controls: true,
    progress: true,
    center: true,
    margin: 0.03,
    minScale: 0.2,
    maxScale: 1.5,
    plugins: [Markdown, Highlight, Notes]
  });

  deck.initialize().then(() => {
    console.log('Reveal.js initialized successfully');
    console.log('Total slides:', deck.getTotalSlides());
  });
});