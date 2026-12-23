import Phaser from 'phaser';
import './style.css';
import { NateTestScene } from './game/NateTestScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: 480,
  height: 320,
  backgroundColor: '#287f9e',
  pixelArt: true,
  roundPixels: true,
  antialias: false,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 480,
    height: 320
  },
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: [NateTestScene]
};

new Phaser.Game(config);
