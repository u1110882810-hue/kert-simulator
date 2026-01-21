namespace SpriteKind {
    export const Coin = SpriteKind.create()
    export const weapon = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenSouth, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level0`)
    scene.setBackgroundImage(img`
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        `)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile0`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    sprites.destroy(otherSprite, effects.rings, 500)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (info.score() > 0) {
        mySprite2 = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . f f f f f . . 
            . . . . . . . . f d d d d d f . 
            . . . . . . . f d b b b b b d f 
            . . . . . . . . f b b b b b f . 
            . f f f f f f f f f b b b f . . 
            f e e e e e e e e e b b b e f . 
            f e e e e e e e e e b b b e f . 
            . f f f f f f f f f b b b f . . 
            . . . . . . . . f b b b b b f . 
            . . . . . . . f d b b b b b d f 
            . . . . . . . . f d d d d d f . 
            . . . . . . . . . f f f f f . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.weapon)
        if (mySprite.vy < 0) {
            mySprite2.setImage(img`
                . . . . f . . . . . . f . . . . 
                . . . f d f . f f . f d f . . . 
                . . f d b b f e e f b b d f . . 
                . . f d b b b b b b b b d f . . 
                . . f d b b b b b b b b d f . . 
                . . f d b b b b b b b b d f . . 
                . . . f d f f e e f f d f . . . 
                . . . . f . f e e f . f . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . . f f . . . . . . . 
                `)
            mySprite2.setVelocity(0, -40)
        } else if (mySprite.vy > 0) {
            mySprite2.setImage(img`
                . . . . . . . f f . . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . . . f e e f . . . . . . 
                . . . . f . f e e f . f . . . . 
                . . . f d f f e e f f d f . . . 
                . . f d b b b b b b b b d f . . 
                . . f d b b b b b b b b d f . . 
                . . f d b b b b b b b b d f . . 
                . . f d b b f e e f b b d f . . 
                . . . f d f . f f . f d f . . . 
                . . . . f . . . . . . f . . . . 
                `)
            mySprite2.setVelocity(0, 40)
        } else if (mySprite.vx < 0) {
            mySprite2.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . f f f f f . . . . . . . . . 
                . f d d d d d f . . . . . . . . 
                f d b b b b b d f . . . . . . . 
                . f b b b b b f . . . . . . . . 
                . . f b b b f f f f f f f f f . 
                . f e b b b e e e e e e e e e f 
                . f e b b b e e e e e e e e e f 
                . . f b b b f f f f f f f f f . 
                . f b b b b b f . . . . . . . . 
                f d b b b b b d f . . . . . . . 
                . f d d d d d f . . . . . . . . 
                . . f f f f f . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
            mySprite2.setVelocity(-40, 0)
        } else if (mySprite.vx > 0) {
            mySprite2.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . f f f f f . . 
                . . . . . . . . f d d d d d f . 
                . . . . . . . f d b b b b b d f 
                . . . . . . . . f b b b b b f . 
                . f f f f f f f f f b b b f . . 
                f e e e e e e e e e b b b e f . 
                f e e e e e e e e e b b b e f . 
                . f f f f f f f f f b b b f . . 
                . . . . . . . . f b b b b b f . 
                . . . . . . . f d b b b b b d f 
                . . . . . . . . f d d d d d f . 
                . . . . . . . . . f f f f f . . 
                . . . . . . . . . . . . . . . . 
                `)
            mySprite2.setVelocity(40, 0)
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    if (lvl > 0 && controller.B.isPressed()) {
        tiles.setTileAt(location, assets.tile`transparency16`)
        info.changeScoreBy(1)
    } else if (controller.B.isPressed()) {
        game.splash("hei Kert, ikke ta på den")
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    if (controller.B.isPressed() && lvl == 0) {
        game.splash("det er Kert bro, hva skjer?")
        game.splash("ta denne, mester axe-spray")
        game.splash("…")
        game.splash("den ligger i kisten der borte")
        lvl += 1
    } else if (controller.B.isPressed() && info.score() == 0) {
        game.splash("hent mester axe-sprayen da")
    } else if (controller.B.isPressed()) {
        game.splash("nå må du gå til den venesuelske prinsessidenten og redde henne fra den orange presidenten")
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenNorth, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level1`)
    scene.setBackgroundImage(img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccbccccccc
        cccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccc
        ccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccbcccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccbccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccbccccccccccccbcccccccccc
        ccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccbcccccccccccccccccccbcccccccccbccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccbccccccccccccccccccccccccbcccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccbcccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccbccccccccccccccccbcccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccbbccccccccccccccccccccccccccccccccc
        ccbcccccccccccccccccccccccccccbcccccccccccbccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccbccccccccccccc
        cccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccbccccbcccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccbccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccbcccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccc
        ccccccccccccccccccccccccbccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccbccccccccccccccccbccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccbccccccccccccccccccccccccbccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccc
        cccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccbcccccccccccccccccbccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccbccccccccccccbcccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccc
        cccccbccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccc
        ccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccbccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccbcccccccccccccccccccccccccccbcccccccccccccccccccccccccccbccccccccccccccccccbcccccccccccccccccccc
        cccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccbcccccccbccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccbccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccbcccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccbccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccc
        cccccccbcccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccbccccccccccccccccccccccccccccccccccccccccbcccccccccbcccccccccbccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccbcccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccbcccccccccccccccccccccbccccccccccccccccccccccccccccccc
        ccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccbcccccccccccccccbccccccccccbcccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccbcccccccbbcccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccbc
        cccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccbcccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccc
        ccccccccbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccbcccccccccccccccccccccccccbbccccccccccccccccccccccccccccccccbcccccccccccccccbcccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccbcccccccccccccccbccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccbccccccccccccccccccccccbcccccccccccccbcccccccccc
        ccccccccccbcccccccccccccccccccccccccccccccbccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccbcc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccc
        cccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccc
        cccccccccccccccccccccbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccbccbcccc
        ccccccccccbcccccccccccccccccccccccccccbcccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccbcccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccbcccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccbcbcccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccbccccccccccccccccccccccbccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccbccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccbcccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccbcccccccccccccccbccccccccccccccccccccccccbcccccccccccccc
        cccccccccccccccccccccccccccbcccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccbccccccccc
        cccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccbcccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccbccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccbbcccccccccccccccccccccccccccccccccccc
        cccccbcccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccb
        ccccccccccccccccccccccccccbcccccccccbccccccccccccccccccccccccbccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcc
        ccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccbccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccbcccccccbccccccccccccccccccccccccccccccbccccccccccccbccccccc
        ccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccbcccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccbcccbcccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccc
        cccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccc
        ccccccccccccbcbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccbcc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccbccccccccccccccccccccccbcccccccccbccccccccccccccccccbcccccccccc
        ccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccbcccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccbcccccbccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccbcccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccbcccccccbcccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccc
        ccccccccccbcccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccbccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccbccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccbccccccccc
        ccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccbcccccccccccbcccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccbcccccccccccccccccccccccccccccccccccccbccccccccbccccccccccccccc
        cccccccccccccccccccccccccccccccccbccccccccccccbcccccccbccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccbccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccbbccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccbccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        `)
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.darkGroundCenter)
    for (let value5 of tiles.getTilesByType(assets.tile`myTile4`)) {
        item = sprites.create(img`
            . . . . . f f f f f f f . . . . 
            . . . . f d d d d d d d f . . . 
            . . . f d d d d d d d f d f . . 
            . . f d f d d d d d d d d d f . 
            . . f d d d d 1 1 d d d d d f . 
            . . f d d d 1 d d 1 d d d d f . 
            . . . f d d d 1 1 d d d f f . . 
            . . . . f e e 1 1 e e f . . . . 
            . . . f e e e 1 1 e e e f . . . 
            . . . f e e e 1 e e e e f . . . 
            . . . f e e e 1 e e e e f . . . 
            . . f e e e e e e e e e f . . . 
            . . f e e e e e e e e e e f . . 
            . . f e e e e e e e e e e f . . 
            . . f e e e e e e e e e e e f . 
            . . . f f f f f f f f f f f . . 
            `, SpriteKind.Food)
        tiles.placeOnTile(item, value5)
        tiles.setTileAt(value5, assets.tile`transparency16`)
    }
})
let item: Sprite = null
let lvl = 0
let mySprite2: Sprite = null
let flower: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(img`
    ................................
    ................................
    ................................
    ....................ff..........
    ...................fccf.........
    ...................fccf.........
    ....fffffffffffffffccccfffff....
    ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
    .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
    .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
    .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
    fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
    fcfcffffffffbfffffffbfffffffcfcf
    .f.f.......fbf.....fbf......f.f.
    ..........fbbbf...fbbbf.........
    ...........fff.....fff..........
    `, SpriteKind.Player)
scene.setBackgroundColor(7)
tiles.setCurrentTilemap(tilemap`level0`)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.collectibleInsignia)
scene.cameraFollowSprite(mySprite)
controller.moveSprite(mySprite)
for (let value5 of tiles.getTilesByType(assets.tile`tile4`)) {
    flower = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . f f f f f f f . . . . 
        . . . . f 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 4 4 4 4 5 5 5 f . . 
        . . f 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
        . . . f 5 5 4 4 5 5 5 5 5 f . . 
        . . . . f 5 5 5 5 5 5 5 f . . . 
        . . . . . f f f f f f f . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Coin)
    animation.runImageAnimation(
    flower,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . f 5 5 5 5 5 5 5 f . . . . 
        . . f 5 4 4 4 4 4 5 5 5 f . . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 4 5 5 5 5 5 5 5 5 5 f . . 
        . f 5 5 5 5 5 5 5 5 5 5 5 f . . 
        . . f 5 5 4 4 4 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 f . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . f f f f f . . . . . . 
        . . . . f 5 5 5 5 5 f . . . . . 
        . . . f 5 4 4 4 4 5 5 f . . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 4 5 5 5 5 5 5 5 f . . . 
        . . f 5 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 4 4 5 5 5 f . . . . 
        . . . . f 5 5 5 5 5 f . . . . . 
        . . . . . f f f f f . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . f 5 4 4 5 5 f . . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 5 5 5 5 5 5 f . . . . 
        . . . . f 5 5 4 5 5 f . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . f 5 4 5 f . . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 5 5 5 5 f . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 4 f . . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 4 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 4 f . . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . f 5 4 5 f . . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 4 5 5 5 f . . . . . 
        . . . . f 5 5 5 5 5 f . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f 5 f . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . f 5 4 4 5 5 f . . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 4 5 5 5 5 5 f . . . . 
        . . . f 5 5 5 5 5 5 5 f . . . . 
        . . . . f 5 5 4 5 5 f . . . . . 
        . . . . . f 5 5 5 f . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    true
    )
    tiles.placeOnTile(flower, value5)
    tiles.setTileAt(value5, assets.tile`transparency16`)
}
forever(function () {
    if (info.score() > 0 && (mySprite2.vx == 0 && mySprite2.vy == 0)) {
        sprites.destroy(mySprite2, effects.warmRadial, 500)
    }
})
game.onUpdateInterval(200, function () {
    if (mySprite.vy < 0) {
        animation.runImageAnimation(
        mySprite,
        [img`
            ................................
            ................................
            ................................
            ...........ff...................
            ..........fccf..................
            ..........fccf..................
            ....ffffffccccffffffffffffff....
            ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
            .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
            .fbfbbbbbbbbbbbbbbbbbbbbbbbbfbf.
            .fbfbbbbbbbbbbbbbbbbbbbbbbbbfbf.
            fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
            fcfcffffffffbfffffffbfffffffcfcf
            .f.f.......fbf....fbbbf.....f.f.
            ..........fbbbf....fff..........
            ...........fff..................
            `,img`
            ................................
            ................................
            ................................
            ...........ff...................
            ..........fccf..................
            ..........fccf..................
            ....ffffffccccffffffffffffff....
            ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
            .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
            .fbfbbbbbbbbbbbbbbbbbbbbbbbbfbf.
            .fbfbbbbbbbbbbbbbbbbbbbbbbbbfbf.
            fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
            fcfcffffffffbfffffffbfffffffcfcf
            .f.f......fbbbf....fbf......f.f.
            ...........fff....fbbbf.........
            ...................fff..........
            `],
        100,
        false
        )
        if (mySprite.vx < 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf....fbbbf.....f.f.
                ..........fbbbf....fff..........
                ...........fff..................
                `,img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f......fbbbf....fbf......f.f.
                ...........fff....fbbbf.........
                ...................fff..........
                `],
            100,
            false
            )
        } else {
            if (mySprite.vx > 0) {
                animation.runImageAnimation(
                mySprite,
                [img`
                    ................................
                    ................................
                    ................................
                    ...........ff...................
                    ..........fccf..................
                    ..........fccf..................
                    ....ffffffccccffffffffffffff....
                    ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                    .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                    .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                    .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                    fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                    fcfcffffffffbfffffffbfffffffcfcf
                    .f.f.......fbf....fbbbf.....f.f.
                    ..........fbbbf....fff..........
                    ...........fff..................
                    `,img`
                    ................................
                    ................................
                    ................................
                    ...........ff...................
                    ..........fccf..................
                    ..........fccf..................
                    ....ffffffccccffffffffffffff....
                    ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                    .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                    .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                    .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                    fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                    fcfcffffffffbfffffffbfffffffcfcf
                    .f.f......fbbbf....fbf......f.f.
                    ...........fff....fbbbf.........
                    ...................fff..........
                    `],
                100,
                false
                )
            }
        }
    } else if (mySprite.vy > 0) {
        if (mySprite.vx > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ................................
                ................................
                ................................
                ...........ff...................
                ..........fccf..................
                ..........fccf..................
                ....ffffffccccffffffffffffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf....fbbbf.....f.f.
                ..........fbbbf....fff..........
                ...........fff..................
                `,img`
                ................................
                ................................
                ................................
                ...........ff...................
                ..........fccf..................
                ..........fccf..................
                ....ffffffccccffffffffffffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f......fbbbf....fbf......f.f.
                ...........fff....fbbbf.........
                ...................fff..........
                `],
            100,
            false
            )
        } else {
            animation.runImageAnimation(
            mySprite,
            [img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf....fbbbf.....f.f.
                ..........fbbbf....fff..........
                ...........fff..................
                `,img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f......fbbbf....fbf......f.f.
                ...........fff....fbbbf.........
                ...................fff..........
                `],
            100,
            false
            )
        }
    } else {
        if (mySprite.vx < 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf....fbbbf.....f.f.
                ..........fbbbf....fff..........
                ...........fff..................
                `,img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f......fbbbf....fbf......f.f.
                ...........fff....fbbbf.........
                ...................fff..........
                `],
            100,
            false
            )
        } else if (mySprite.vx > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ................................
                ................................
                ................................
                ...........ff...................
                ..........fccf..................
                ..........fccf..................
                ....ffffffccccffffffffffffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf....fbbbf.....f.f.
                ..........fbbbf....fff..........
                ...........fff..................
                `,img`
                ................................
                ................................
                ................................
                ...........ff...................
                ..........fccf..................
                ..........fccf..................
                ....ffffffccccffffffffffffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbbffffbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f......fbbbf....fbf......f.f.
                ...........fff....fbbbf.........
                ...................fff..........
                `],
            100,
            false
            )
        } else {
            mySprite.setImage(img`
                ................................
                ................................
                ................................
                ....................ff..........
                ...................fccf.........
                ...................fccf.........
                ....fffffffffffffffccccfffff....
                ..ffbbbbbbbbbbbbbbbbbbbbbbbbff..
                .fbbbbbbbbbbbbbbbbbbbbbbbbbbbbf.
                .fbfbbbbbbbfbbbbbbbbbfbbbbbbfbf.
                .fbfbbbbbbbbbbffffbbbbbbbbbbfbf.
                fcccbbbbbbbbbbbbbbbbbbbbbbbbcccf
                fcfcffffffffbfffffffbfffffffcfcf
                .f.f.......fbf.....fbf......f.f.
                ..........fbbbf...fbbbf.........
                ...........fff.....fff..........
                `)
        }
    }
})
