 const cursor = document.querySelector('.cursor');

let clientX = window.innerWidth / 2;
let clientY = window.innerHeight / 2;

let pageX = clientX + window.scrollX;
let pageY = clientY + window.scrollY;

document.addEventListener('mousemove', (e) => {
  clientX = e.clientX;
  clientY = e.clientY;

  pageX = e.pageX;
  pageY = e.pageY;
  cursor.style.opacity = '1'
});

window.addEventListener('scroll', () => {
  pageX = clientX + window.scrollX;
  pageY = clientY + window.scrollY;
  
});

gsap.ticker.add(() => {

  gsap.to(cursor, {
    x: pageX,
    y: pageY,
    duration: 0.4,
    ease: "power3.out"
  });
});

  
const hoverTargets = document.querySelectorAll('button, a, input, textarea, label');

  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursor, {
        scale: 0,
        duration: 0.2,
        ease: "power3.inOut"
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.2,
        ease: "power3.inOut"
      });
    });
  });