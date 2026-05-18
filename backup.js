// js.js
document.addEventListener('DOMContentLoaded', () => {
    console.log('Receitas App Loaded');

    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Carousel logic
    const carousel = document.getElementById('recipe-carousel');
    const scrollRightBtn = document.getElementById('scroll-right-btn');

    if (carousel && scrollRightBtn) {
        scrollRightBtn.addEventListener('click', () => {
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            // if we reach the end, scroll back to 0
            if (carousel.scrollLeft >= maxScroll - 10) {
                carousel.scrollLeft = 0;
            } else {
                carousel.scrollLeft += 300; // width of card + gap
            }
        });
    }


    // Recipe Modal Logic
    const recipeCardsAll = document.querySelectorAll('.recipe-card');
    const recipeModalEl = document.getElementById('recipeModal');

    if (recipeModalEl && recipeCardsAll.length > 0) {
        const modalInstance = new bootstrap.Modal(recipeModalEl);

        const modalTitle = document.getElementById('modalRecipeTitle');
        const modalImg = document.getElementById('modalRecipeImg');
        const modalTime = document.getElementById('modalRecipeTime');
        const modalBadge = document.getElementById('modalRecipeBadge');

        recipeCardsAll.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.querySelector('.recipe-title').innerText;
                const imgSrc = card.querySelector('.recipe-card-img').src;
                const timeStr = card.querySelector('.recipe-meta').innerText;
                const badgeStr = card.querySelector('.recipe-badge').innerText;

                if (modalTitle) modalTitle.innerText = title.replace('\n', ' ');
                if (modalImg) modalImg.src = imgSrc;
                if (modalTime) modalTime.innerText = timeStr.trim();
                if (modalBadge) modalBadge.innerText = badgeStr;

                modalInstance.show();
            });
        });
    }

    // GSAP Animations
    if (typeof gsap !== 'undefined') {
        let mm = gsap.matchMedia();

        // Anima��es para Desktop
        mm.add("(min-width: 992px)", () => {
            gsap.from(".hero-section .col-lg-8 > *", { x: -100, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power3.out" });
            gsap.from(".hero-section .position-absolute.end-0", { x: 100, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.3 });
            gsap.from(".navbar > .container", { y: -100, opacity: 0, duration: 1, ease: "power3.out", delay: 1.2 });

            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);

                gsap.from(".essence-section .col-lg-3 img", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, x: -50, opacity: 0, duration: 1, ease: "power3.out" });
                gsap.from(".essence-section .col-lg-5 > *", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                gsap.from(".essence-section .col-lg-4 img", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, x: 50, opacity: 0, duration: 1, ease: "power3.out" });

                gsap.from(".explore-section .col-lg-4 > *", { scrollTrigger: { trigger: ".explore-section", start: "top 50%", toggleActions: "play none none reverse" }, x: -50, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                gsap.from(".explore-section .recipe-card", { scrollTrigger: { trigger: ".explore-section", start: "top 50%", toggleActions: "play none none reverse" }, x: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" });

                gsap.from(".app-section .col-lg-5 > *", { scrollTrigger: { trigger: ".app-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                gsap.from(".app-section .col-lg-4 .phone-frame", { scrollTrigger: { trigger: ".app-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 50, opacity: 0, duration: 1, ease: "power3.out" });

                gsap.from(".community-section .col-lg-6 > *", { scrollTrigger: { trigger: ".community-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
            }
        });

        // Mobile Animations
        mm.add("(max-width: 991px)", () => {
            gsap.from(".hero-section .col-lg-8 > *", { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
            gsap.from(".navbar > .container", { y: -50, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });

            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);

                const mobileElements = [
                    ".essence-section .col-lg-3 img",
                    ".essence-section .col-lg-5",
                    ".essence-section .col-lg-4 img",
                    ".explore-section .col-lg-4",
                    ".explore-section .recipe-card",
                    ".app-section .col-lg-5",
                    ".app-section .col-lg-4 .phone-frame",
                    ".community-section .col-lg-6"
                ];

                mobileElements.forEach(selector => {
                    const elements = document.querySelectorAll(selector);
                    elements.forEach(el => {
                        gsap.from(el, {
                            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
                            y: 30, opacity: 0, duration: 0.8, ease: "power2.out"
                        });
                    });
                });
            }
        });
    }
});

