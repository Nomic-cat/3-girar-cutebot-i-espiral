input.onButtonPressed(Button.A, function () {
    cuteBot.motors(100, 20)
    basic.pause(2000)
    cuteBot.stopcar()
})
input.onSound(DetectedSound.Loud, function () {
    cuteBot.motors(100, 50)
    basic.pause(2000)
    cuteBot.motors(100, 40)
    basic.pause(2000)
    cuteBot.motors(100, 30)
    basic.pause(1500)
    cuteBot.motors(100, 20)
    basic.pause(1500)
    cuteBot.motors(100, 10)
    basic.pause(1000)
    cuteBot.stopcar()
})
/**
 * Exercici proposat: girar en espiral
 */
input.onButtonPressed(Button.B, function () {
    cuteBot.motors(100, 50)
    basic.pause(2000)
    cuteBot.stopcar()
})
