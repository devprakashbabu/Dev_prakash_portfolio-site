document.addEventListener("DOMContentLoaded", function () {

    console.log("Animation file loaded");

    if (typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined") {
        console.error("GSAP or ScrollTrigger not loaded");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // 1. Navbar entrance
    gsap.from(".header", {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // 2. Hero text entrance
    gsap.from(".hero-copy > *", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
    });

    // 3. Robot image entrance
    gsap.from(".hero-image", {
        x: 150,
        scale: 1.15,
        opacity: 0,
        duration: 2,
        ease: "power3.out"
    });

    // 4. Robot scroll parallax
    gsap.to(".hero-image", {
        y: 100,
        scale: 1.1,
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    // 5. Project card scroll animation
    gsap.utils.toArray(".project-card").forEach(card => {

        gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                once: true
            }
        });

    });

    // 6. Section heading animation
    gsap.utils.toArray("section h2").forEach(heading => {

        gsap.from(heading, {
            x: -60,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                once: true
            }
        });

    });

    console.log("GSAP animations initialized");

});