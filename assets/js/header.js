
const header = document.querySelector('header');
const chats = document.querySelectorAll('.chat_btn');
const burger = header.querySelector('.burger')
const nav = header.querySelector('nav')
const navPlus = header.querySelector('nav ul .plus')
const navUl = header.querySelector('nav ul')
const navSubMenu = header.querySelector('nav ul .submenu')
let navUlActive = false
navPlus.addEventListener('click', ()=>{
    if(!navUlActive){
        navUlActive = true
        navSubMenu.style.height = '100vh'
        navUl.classList.add('animation')
        setTimeout(() => {
            navUl.classList.add('active')
        }, 500);
    }else{
         navUlActive = false
         navUl.classList.remove('active')
         setTimeout(() => {
            navSubMenu.style.height = '0'
            setTimeout(() => {
                navUl.classList.remove('animation')
            }, 300);
         }, 20);
        
    }
    
    
})

burger.addEventListener('click', ()=>{
        if(nav.classList.contains('ready')){
            burger.classList.toggle('active')
            header.classList.toggle('active')
            if(burger.classList.contains('active')){
                nav.classList.add('active')
                nav.classList.remove('ready')
                setTimeout(() => nav.classList.add('animation', 'ready'), 10);
            }else{
                nav.classList.remove('animation', 'ready')
                setTimeout(() => {
                    nav.classList.remove('active')
                    nav.classList.add('ready')
                } , 500);
            }
        }
})

const scrollCheck = () => window.pageYOffset/2 < 10 ? header.classList.remove('active') : header.classList.add('active')
    
window.addEventListener('scroll', ()=>{
    scrollCheck()
    let scrollTop = window.scrollY || document.documentElement.scrollTop;
    chats.forEach(chat => scrollTop +  window.innerHeight + 20 >= document.documentElement.scrollHeight ? chat.classList.add('bottom') : chat.classList.remove('bottom'));
    

})

scrollCheck()