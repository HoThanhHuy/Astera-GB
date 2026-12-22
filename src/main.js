import Phaser from 'phaser';
import './style.css';
import { NewarkScene } from './game/NewarkScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: 480,
  height: 320,
  backgroundColor: '#7bc8d4',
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
  scene: [NewarkScene]
};

new Phaser.Game(config);