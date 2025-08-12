const resedenceCardsTabs = document.querySelectorAll('.resedence_cards_tabs .resedence_cards_tab')
const resedenceCards = document.querySelectorAll('.resedence_cards .resedence_card')

resedenceCardsTabs.forEach(resedenceCardsTab => {
    resedenceCardsTab.addEventListener('click', ()=>{
        let cardsType = resedenceCardsTab.classList[1]
        for (let i = 0; i < resedenceCardsTabs.length; i++) {
            resedenceCardsTabs[i].classList.remove('active')
        }
        resedenceCardsTab.classList.add('active')
        for (let i = 0; i < resedenceCards.length; i++) {
            if(resedenceCards[i].classList.contains(cardsType)){
                resedenceCards[i].style.display = 'block'
            }else{
                resedenceCards[i].style.display = 'none'
            }
            
        }
    })
})