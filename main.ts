function leds () {
    basic.showIcon(IconNames.Square)
    basic.pause(10)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(10)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(10)
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10)
    basic.showIcon(IconNames.Diamond)
    basic.pause(10)
    basic.showLeds(`
        # . . . #
        . . . . .
        . . . . .
        . . . . .
        # . . . #
        `)
    basic.pause(10)
    basic.clearScreen()
}
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        leds()
        basic.pause(500)
        basic.showIcon(IconNames.Heart)
    }
    if (input.buttonIsPressed(Button.B)) {
        leds()
        basic.pause(500)
        basic.showIcon(IconNames.SmallHeart)
    }
})
