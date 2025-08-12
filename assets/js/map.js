const placesInList = document.querySelectorAll('.map_section .place')
const placesOnMap = document.querySelectorAll('.map_section .places-on-map')

const activeUpdate = (index) =>{
    for (let i = 0; i < placesOnMap.length && i < placesInList.length; i++) {
        placesOnMap[i].classList.remove('active')
        placesInList[i].classList.remove('active')
    }
    placesInList[index].classList.add('active')
    placesOnMap[index].classList.add('active')
}

placesOnMap.forEach((placeOnMap, index) => placeOnMap.querySelector('span').addEventListener('mouseover', () => activeUpdate(index)));
placesInList.forEach((placeInList, index) => placeInList.addEventListener('mouseover', () => activeUpdate(index)));