export class Preloader extends Phaser.Scene
{
    constructor()
    {
        super({
            key: 'Preloader'
        });
    }

    preload ()
    {
        this.load.setPath("src/assets/");

        this.load.image("volume-icon", "ui/volume.png");
        this.load.image("volume-icon_off", "ui/volume-off.png");

        this.load.audio("theme-song", "audio/fat-caps-audionatix.mp3");
        this.load.audio("whoosh", "audio/whoosh.mp3");
        this.load.audio("game-over", "audio/game-over.mp3");
        this.load.audio("card-flip", "audio/card-flip.mp3");
        this.load.audio("card-match", "audio/card-match.mp3");
        // this.load.audio("card-mismatch", "audio/card-mismatch.mp3");
        this.load.audio("card-slide", "audio/card-slide.mp3");
        this.load.audio("victory", "audio/victory.mp3");
        this.load.image("card-back", "cards/card-back.png");
        this.load.image("card-1", "cards/card1.png");
        this.load.image("card-2", "cards/card2.png");
        this.load.image("card-3", "cards/card3.png");
        this.load.image("card-4", "cards/card4.png");
        this.load.image("card-5", "cards/card5.png");
        this.load.image("card-6", "cards/card6.png");

        this.load.image("heart", "ui/heart.png");

    }

    create ()
    {
        this.scene.start("Play");
    }
}