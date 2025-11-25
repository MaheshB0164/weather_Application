//http://api.weatherapi.com/v1/current.json?key=33e715c8ad1d47368c3140546250103&q=mumbai&aqi=no

const temperatureField = document.querySelector(".temp");
const locationfield = document.querySelector(".time_location p");
const dateandtimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector('form')

form.addEventListener('submit', searchForLocation)


let target = 'Lucknow'

const fetchresults = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=33e715c8ad1d47368c3140546250103&q=${targetLocation}&aqi=no`

    const res = await fetch(url)

    const data = await res.json()

    console.log(data)

    let locationName = data.location.name
    let time = data.location.localtime

    let temp = data.current.temp_c
    let condition = data.current.condition.text

    updateDetails(temp, locationName, time, condition)
}


function updateDetails(temp, locationName, time, condition) {


    let splitDate = time.split('')[0]

    let splitTime = time.split('')[1]

    let currentDay = getDayName (new Date(splitDate).getDay())


    temperatureField.innerText = temp
    locationfield.innerText = locationName
    dateandtimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`;
    conditionField.innerText = condition


}


function searchForLocation(e) {
    e.preventDefault()

    target = searchField.value

    fetchresults(target)
}

fetchresults(target)

function getDayName(number) {
    switch (number) {
        case 0:
            return 'sunday'
        case 1:
            return 'monday'
        case 2:
            return 'tuesday'
        case 3:
            return 'wednesday'
        case 4:
            return 'thursday'
        case 5:
            return 'friday'
        case 6:
            return 'saturday'
    }
}