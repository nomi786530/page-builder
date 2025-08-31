// src/components/elements/elementRegistry.js
import TextElement from './TextElement';
import ImageElement from './ImageElement';
import ButtonElement from './ButtonElement';
import VideoElement from './VideoElement';
import Container from './Container';
import Accordion from './Accordion';

const elementRegistry = {
  text: TextElement,
  image: ImageElement,
  button: ButtonElement,
  video: VideoElement,
  container: Container,
  accordion: Accordion,
};

export default elementRegistry;