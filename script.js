gsap.registerPlugin(ScrollTrigger);

let figura1 = document.getElementsByClassName("shape-fixed1");
let figura2 = document.getElementsByClassName("shape-move");

//Estado inicial que se modifica al hacer scroll

gsap.set(figura1, {
    rotation: 0,
    backgroundColor: "hsl(0, 100%, 50%)", //Tono, Saturación, Luz
    opacity: 1,
    borderRadius: "5%"
});

//Definir animación apartir del scroll

gsap.to(figura1, {
    rotation: 360,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360, 100%, 50%)",
    ease: "none",
    
    scrollTrigger:{
        trigger: "body", //En donde va a suceder esta animación
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

//Ejercicio

gsap.set(figura2, {
    rotation: 0,
    x: 0,
    backgroundColor: "hsl(0, 100%, 50%)", 
    opacity: 1,
    borderRadius: "5%"
});

gsap.to(figura2, {
    rotation: 180,
    x: 1400,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360, 100%, 50%)",
    ease: "none",
    
    scrollTrigger:{
        trigger: "body", 
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});