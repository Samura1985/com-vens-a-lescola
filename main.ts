input.onButtonPressed(Button.A, function () {
    caminant += 1
    basic.showString("a peu")
    basic.pause(1000)
    basic.showString("")
})
input.onButtonPressed(Button.AB, function () {
    basic.showString("A peu: ")
    basic.pause(1000)
    basic.showString("" + (caminant))
    basic.pause(1000)
    basic.showString("")
    basic.showString("Vehicle")
    basic.pause(1000)
    basic.showString("" + (vehicle))
    basic.pause(1000)
    basic.showString("")
})
input.onButtonPressed(Button.B, function () {
    vehicle += 1
    basic.showString("vehicle")
    basic.pause(1000)
    basic.showString("")
})
let caminant = 0
let vehicle = 0
vehicle = 0
caminant = 0
