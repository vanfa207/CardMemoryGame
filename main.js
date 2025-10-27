import { Preloader } from './src/scenes/Preloader.js';
import { Play } from './src/scenes/Play.js';

const config = {
    title: 'Card Memory Game',
    type: Phaser.AUTO,
    backgroundColor: '#192a56',
    width: 550,
    height: 600,
    parent: 'phaser-example', // Make sure you have an element with this ID in index.html
    render: {
        pixelArt: true,
    },
    // Define the scenes and their order
    scene: [
        Preloader,
        Play 
    ]
};

// Start the game
new Phaser.Game(config);