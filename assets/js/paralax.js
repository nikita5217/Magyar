(() => {

const paralaxImages = document.querySelectorAll('.info_paralax_section .img img')
const topParalaxBlock = document.querySelector('.top_section_following_paralax .background')

const topParalaxBlockMove = e =>{
    clientX = e.clientX;
    clientY = e.clientY;
    topParalaxBlock.style.transform = `translate(${((window.innerWidth/2) - clientX)/10}px,${((window.innerHeight/2) - clientY)/10}px)`
}

if(topParalaxBlock) document.addEventListener('mousemove', topParalaxBlockMove);

function getOffsetTop(el) {
  const rect = el.getBoundingClientRect();
  return rect.top + window.scrollY;
}

paralaxImages.forEach(paralaxImage => {
    let elemOffsetTop = getOffsetTop(paralaxImage)
    
    window.addEventListener('scroll', () => {
        if(elemOffsetTop < window.scrollY + window.innerHeight) paralaxImage.style.transform = `translateY(${-(elemOffsetTop - (window.scrollY + window.innerHeight))/6}px)`
});
});

  })();