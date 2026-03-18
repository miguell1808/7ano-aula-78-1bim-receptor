radio.onReceivedNumber(function (receivedNumber) {
    temp_externa = receivedNumber
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(temp_externa)
})
let temp_externa = 0
radio.setGroup(84)
