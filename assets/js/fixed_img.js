const fixedImgSection = document.querySelector('.fixed_img_section')
const fixedImg = fixedImgSection.querySelector('.fixed-img')
const rollingStringSection = document.querySelector('.rolling_string_section')
const rollingStrings = rollingStringSection.querySelector('.rolling_string_section .text-lines')


const scrollActions = () =>{
    let scrollTop = window.scrollY || document.documentElement.scrollTop;
    if(scrollTop + window.innerHeight * 1.2 > rollingStringSection.offsetTop &&scrollTop + window.innerHeight * 1.2 < rollingStringSection.offsetTop + window.innerHeight* 2){
        rollingStrings.style.marginLeft = `-${(scrollTop + window.innerHeight * 1.2) - rollingStringSection.offsetTop}px`
    }
    if(scrollTop >= fixedImgSection.offsetTop && scrollTop <= fixedImgSection.offsetTop + window.innerHeight*3 && !fixedImg.classList.contains('fixed')){
        fixedImg.classList.add('fixed')
    }else if(scrollTop <= fixedImgSection.offsetTop && fixedImg.classList.contains('fixed')){
        fixedImg.classList.remove('fixed')
    }else if(scrollTop >= fixedImgSection.offsetTop + window.innerHeight*3 && fixedImg.classList.contains('fixed')){
        fixedImg.classList.remove('fixed')
    }
}

window.addEventListener('scroll', scrollActions)
window.addEventListener('resize', scrollActions)

scrollActions()