input.onButtonPressed(Button.A, function () {
    armed = true
    alarmTriggered = false
    readyAt = input.runningTime() + 3000
})
input.onGesture(Gesture.Shake, function () {
    if (armed && input.runningTime() >= readyAt) {
        alarmTriggered = true
    }
})
input.onButtonPressed(Button.B, function () {
    armed = false
    alarmTriggered = false
})
let readyAt = 0
let alarmTriggered = false
let armed = false
let strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
strip.clear()
strip.show()
basic.forever(function () {
    if (!(armed)) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Black))
    } else if (alarmTriggered) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
    } else if (input.runningTime() < readyAt) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Yellow))
    } else {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
    }
    strip.show()
    basic.pause(200)
})
