/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),  
      navToggle = document.getElementById('nav-toggle'),
      navClose =document.getElementById('nav-close')

/*===== MENU SHOW =====*/
if(navToggle){
    navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

if(navClose){
    navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')  
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== ADD SHADOW HEADER ===============*/
const shdowHeader = () =>{
    const header = document.getElementById('header')
    this.scrollY >= 50 ? header.classList.add('shadow-header')
                        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shdowHeader);

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scroDown = window.scrollY;
    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        if(scroDown > sectionTop && scroDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link');
        }
        else{
            sectionsClass.classList.remove('active-link');
        }
    }) 
}
window.addEventListener('scroll', scrollActive)

window.addEventListener('scroll', scrollActive)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin:'top',
    distance:'60px',
    duration:2000,
    delay:300,
    reset:true, //anmations repeat
    
})

sr.reveal(`.home__data, .about__data, .order__card, .combo__content, .contact__data, .footer__content`)
sr.reveal(`.home__images`,{delay:700, origin:'bottom'})
sr.reveal(`.about__images`,{delay:800, origin:'bottom'})
sr.reveal(`.contact__info`,{delay:900, origin:'left'})
sr.reveal(`.home__dam-1, .home__dam-2, .home__dam-3, .home__dam-4, .home__dam-5, .about__dam-1, .about__dam-2, .about__dam-3, .about__dam-4, .contact__dam-1, .contact__dam-2, .contact__dam-3, .contact__dam-4`,{interval:100, origin:'top'})
sr.reveal(`.order__shape-1, .order__shape-2`,{interval:100, origin:'left'})
sr.reveal(`.order__tooltip-1, .order__tooltip-2`,{interval:100, origin:'right'})
sr.reveal(`.combo__numbers, .combo__titles, .combo__data`,{interval:100, origin:'bottom'})
sr.reveal(`.footer__logo, .footer__social, .footer__pay, .footer__form`,{interval:100, origin:'top'})
sr.reveal(`.footer__copy`,{interval:100, origin:'bottom'})
sr.reveal(`.about__tooltip-1, .about__tooltip-2`,{interval:100, origin:'bottom'})


