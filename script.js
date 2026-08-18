const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    multiplier: 0.9,
    lerp: 0.08
});

function firstPageAnim() {

    const tl = gsap.timeline();

    tl.from("#nav", {
        y: -30,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    })

    .to(".boundingelem", {
        y: 0,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.15
    }, "-=0.7")

    .from(".hero-label", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.8")

    .from("#chhotiheadings", {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out"
    }, "-=0.5")

    .from("#herofooter", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.7");

}

function initCursor() {

    const cursor = document.querySelector("#minicircle");

    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentX = mouseX;
    let currentY = mouseY;

    let previousX = mouseX;
    let previousY = mouseY;

    let targetScaleX = 1;
    let targetScaleY = 1;

    window.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        const velocityX = mouseX - previousX;
        const velocityY = mouseY - previousY;

        targetScaleX = gsap.utils.clamp(
            0.75,
            1.45,
            1 + Math.abs(velocityX) * 0.025
        );

        targetScaleY = gsap.utils.clamp(
            0.75,
            1.45,
            1 + Math.abs(velocityY) * 0.025
        );

        previousX = mouseX;
        previousY = mouseY;

    });


    function animateCursor() {

        currentX += (mouseX - currentX) * 0.18;
        currentY += (mouseY - currentY) * 0.18;

        gsap.set(cursor, {
            x: currentX,
            y: currentY,
            xPercent: -50,
            yPercent: -50,
            scaleX: targetScaleX,
            scaleY: targetScaleY
        });

        targetScaleX += (1 - targetScaleX) * 0.08;
        targetScaleY += (1 - targetScaleY) * 0.08;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();


    /* Cursor hover effect */

    const interactiveElements = document.querySelectorAll(
        "a, button, .elem"
    );

    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            gsap.to(cursor, {
                scale: 2.5,
                duration: 0.3,
                ease: "power3.out"
            });

        });

        element.addEventListener("mouseleave", () => {

            gsap.to(cursor, {
                scale: 1,
                duration: 0.3,
                ease: "power3.out"
            });

        });

    });

}

function projectImageEffect() {

    const projects = document.querySelectorAll(".elem");

    projects.forEach((project) => {

        const image = project.querySelector("img");

        if (!image) return;

        let previousX = 0;
        let rotation = 0;


        project.addEventListener("mouseenter", () => {

            gsap.to(image, {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: "power3.out"
            });

        });


        project.addEventListener("mouseleave", () => {

            gsap.to(image, {
                opacity: 0,
                scale: 0.9,
                rotation: 5,
                duration: 0.5,
                ease: "power3.out"
            });

        });


        project.addEventListener("mousemove", (event) => {

            const rect = project.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const movement = event.clientX - previousX;

            rotation = gsap.utils.clamp(
                -18,
                18,
                movement * 0.8
            );

            previousX = event.clientX;

            gsap.to(image, {
                left: x,
                top: y,
                rotation: rotation,
                duration: 0.45,
                ease: "power3.out"
            });

        });

    });

}

function projectRevealAnimation() {

    gsap.utils.toArray(".elem").forEach((project) => {

        gsap.from(project, {
            opacity: 0,
            y: 80,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: project,
                start: "top 85%"
            }
        });

    });

}

function aboutAnimation() {

    const aboutText = document.querySelector("#textabout");

    if (!aboutText) return;

    gsap.from(aboutText, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out"
    });

}

function updateClock() {

    const clock = document.querySelector("#clock");

    if (!clock) return;

    const now = new Date();

    let hours = now.getHours();

    const minutes = String(now.getMinutes()).padStart(2, "0");

    const seconds = String(now.getSeconds()).padStart(2, "0");

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    clock.textContent =
        `${String(hours).padStart(2, "0")}:${minutes}:${seconds} ${period}`;

}

function menuInteraction() {

    const menu = document.querySelector(".menu-btn");

    if (!menu) return;

    menu.addEventListener("click", () => {

        menu.classList.toggle("active");

        const icon = menu.querySelector(".menu-icon");

        if (menu.classList.contains("active")) {

            gsap.to(icon.children[0], {
                rotation: 45,
                y: 3,
                duration: 0.3
            });

            gsap.to(icon.children[1], {
                rotation: -45,
                y: -3,
                duration: 0.3
            });

        } else {

            gsap.to(icon.children[0], {
                rotation: 0,
                y: 0,
                duration: 0.3
            });

            gsap.to(icon.children[1], {
                rotation: 0,
                y: 0,
                duration: 0.3
            });

        }

    });

}

document.addEventListener("DOMContentLoaded", () => {

    firstPageAnim();

    initCursor();

    projectImageEffect();

    menuInteraction();

    updateClock();

    setInterval(updateClock, 1000);

});

if ("ontouchstart" in window) {

    const cursor = document.querySelector("#minicircle");

    if (cursor) {
        cursor.style.display = "none";
    }

}