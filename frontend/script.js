
let total = document.getElementById("total")
let perPerson = document.getElementById("person")

let billInput = document.querySelector("#input1 input")
let peopleInput = document.querySelector("#input2 input")
let customInput = document.getElementById("custom")
customInput.addEventListener('input', custom)



let totalTip = 0
let tipPerPerson = 0

function getValues() {
    let bill = parseFloat(billInput.value)
    let people = parseInt(peopleInput.value, 10)

    if (isNaN(bill) || bill < 0) {
        bill = 0
    }
    if (isNaN(people) || people <= 0) {
        people = 0
    }

    return { bill, people }
}

function formatAmount(value) {
    return "$" + value.toFixed(2)
}

function calculateTip(percent) {
    let { bill, people } = getValues()

    if (people === 0) {
        total.innerText = "$0.00"
        perPerson.innerText = "$0.00"
        return
    }

    let totalTip = (bill * percent) / 100
    let tipPerPerson = totalTip / people

    total.innerText = formatAmount(totalTip)
    perPerson.innerText = formatAmount(tipPerPerson)
}

function fivePercent() {
    calculateTip(5)
}

function tenPercent() {
    calculateTip(10)
}

function fifteenPercent() {
    calculateTip(15)
}

function twentyFivePercent() {
    calculateTip(25)
}

function FiftyPercent() {
    calculateTip(50)
}

function custom() {
    let percent = parseFloat(customInput.value)
    if (isNaN(percent) || percent <= 0) return
    calculateTip(percent)
}

function reset() {
    total.innerText = "$0.00"
    perPerson.innerText = "$0.00"
    billInput.value = ""
    peopleInput.value = ""
    customInput.value = ""
}
