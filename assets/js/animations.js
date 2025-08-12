let rightAnimatedBlocks = document.querySelectorAll('.right-animation')
let leftAnimatedBlocks = document.querySelectorAll('.left-animation')


let fadeOutAnimatedBlocks = document.querySelectorAll('.fade-out')

for (const rightAnimatedBlock of rightAnimatedBlocks) {
    gsap.from(rightAnimatedBlock, {
        scrollTrigger: {
            trigger: rightAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        x: 300,
        duration: .7,
        delay: .1
    });
}

for (const leftAnimatedBlock of leftAnimatedBlocks) {
    gsap.from(leftAnimatedBlock, {
        scrollTrigger: {
            trigger: leftAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        x: -300,
        duration: .7,
        delay: .1
    });
}
        
for (const fadeOutAnimatedBlock of fadeOutAnimatedBlocks) {
    if(fadeOutAnimatedBlock.classList.contains('fade-out-dealy')){
        gsap.from(fadeOutAnimatedBlock, {
        scrollTrigger: {
            trigger: fadeOutAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 100,
        duration: .7,
        delay: .3
    });
    }else{
        gsap.from(fadeOutAnimatedBlock, {
        scrollTrigger: {
            trigger: fadeOutAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 100,
        duration: .7,
        delay: .1
    });
    }   
    
}