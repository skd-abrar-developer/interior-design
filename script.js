// Smooth Scroll Disabled for absolute stability
/*
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
*/

// Load Components (Header & Footer)
async function loadComponents() {
    const headerPlaceholder = document.getElementById("header-placeholder");
    const footerPlaceholder = document.getElementById("footer-placeholder");

    if (headerPlaceholder) {
        try {
            const response = await fetch("header.html");
            const data = await response.text();
            headerPlaceholder.innerHTML = data;
            initHeaderLogic();
        } catch (error) {
            console.error("Error loading header:", error);
        }
    }

    if (footerPlaceholder) {
        try {
            const response = await fetch("footer.html");
            const data = await response.text();
            footerPlaceholder.innerHTML = data;
        } catch (error) {
            console.error("Error loading footer:", error);
        }
    }
}
loadComponents();

function initHeaderLogic() {
    // Room Details Tab Switcher
    const roomData = {
        living: {
            title: 'Living Room',
            image: 'https://kits.roxthemes.com/niddo/wp-content/uploads/2026/03/services-2-1024x683.webp',
            icon: 'fa-couch',
            desc: 'Designed for effortless elegance and absolute comfort. Our living spaces feature double-height ceilings and artisanal materials.'
        },
        master: {
            title: 'Master Bedroom',
            image: 'https://i.pinimg.com/1200x/0a/87/74/0a8774e6ba1b41764b26a6431ed620aa.jpg',
            icon: 'fa-bed',
            desc: 'A sanctuary of silence and light. The master suite offers a private terrace and a custom walk-in atelier.'
        },
        kitchen: {
            title: 'Modern Kitchen',
            image: 'https://i.pinimg.com/1200x/df/e4/55/dfe4558fc7987b8e3290e26cc1dacf5a.jpg',
            icon: 'fa-utensils',
            desc: 'Culinary excellence meets architectural precision. Equipped with state-of-the-art appliances and marble islands.'
        },
        bathroom: {
            title: 'Luxury Bathroom',
            image: 'https://i.pinimg.com/1200x/03/28/4a/03284a6ed0362a661c2bdbd265a3bb5b.jpg',
            icon: 'fa-bath',
            desc: 'Spa-inspired retreats with monolithic stone baths and panoramic city views from the shower.'
        }
    };

    const roomTabs = document.querySelectorAll('.room-tab');
    const roomImage = document.getElementById('room-main-image');
    const roomTitle = document.getElementById('room-title');
    const roomDesc = document.getElementById('room-desc');
    const roomIcon = document.getElementById('room-icon');

    if (roomImage) {
        roomTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const roomKey = tab.dataset.room;
                const data = roomData[roomKey];

                // Update active tab
                roomTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update Content with animation
                roomImage.classList.remove('updating');
                void roomImage.offsetWidth; // Trigger reflow
                roomImage.classList.add('updating');

                setTimeout(() => {
                    roomImage.src = data.image;
                    roomTitle.textContent = data.title;
                    roomDesc.textContent = data.desc;
                    roomIcon.className = `fas ${data.icon} text-[#004d5a] text-2xl`;
                }, 100);
            });
        });
    }

    // Architectural Blueprints Tab Switcher
    const blueprintData = {
        executive: {
            title: 'Executive Suite',
            desc: 'Luxury living at its finest, designed for those who demand excellence in every square foot.',
            beds: 4, baths: 5, sqft: 3450, parking: 2,
            image: 'https://i.pinimg.com/1200x/2d/a0/78/2da0781702844280b62e49c95f16b7a5.jpg'
        },
        garden: {
            title: 'Garden View Loft',
            desc: 'Seamlessly blending indoor elegance with outdoor serenity, perfect for the modern urbanite.',
            beds: 2, baths: 2, sqft: 1850, parking: 1,
            image: 'https://i.pinimg.com/1200x/03/28/4a/03284a6ed0362a661c2bdbd265a3bb5b.jpg'
        },
        sunset: {
            title: 'Sunset Duplex',
            desc: 'Panoramic views and double-height ceilings create a breathtaking backdrop for your lifestyle.',
            beds: 3, baths: 4, sqft: 2750, parking: 2,
            image: 'https://i.pinimg.com/1200x/df/e4/55/dfe4558fc7987b8e3290e26cc1dacf5a.jpg'
        },
        penthouse: {
            title: 'The Penthouse',
            desc: 'The pinnacle of the Niddo collection, featuring a private rooftop pool and 360-degree views.',
            beds: 5, baths: 6, sqft: 5200, parking: 3,
            image: 'https://i.pinimg.com/1200x/0a/87/74/0a8774e6ba1b41764b26a6431ed620aa.jpg'
        },
        family: {
            title: 'Elite Family Suite',
            desc: 'Expansive spaces designed for family harmony, featuring dedicated kids zones and study rooms.',
            beds: 4, baths: 4, sqft: 3100, parking: 2,
            image: 'https://i.pinimg.com/236x/d9/10/95/d9109504e6e54ed129225a5759a9cfdc.jpg'
        }
    };

    const blueprintTabs = document.querySelectorAll('.blueprint-tab');
    const blueprintTitle = document.getElementById('blueprint-title');
    const blueprintDesc = document.getElementById('blueprint-desc');
    const blueprintImg = document.getElementById('blueprint-main-image');
    const specBeds = document.getElementById('spec-beds');
    const specBaths = document.getElementById('spec-baths');
    const specSqft = document.getElementById('spec-sqft');
    const specParking = document.getElementById('spec-parking');

    if (blueprintImg) {
        blueprintTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const id = tab.dataset.id;
                const data = blueprintData[id];

                // Shuffle logic: Add a tiny bit of random variation to specs if it feels "stale"
                // Or just update them to the distinct values
                const beds = data.beds.toString().padStart(2, '0');
                const baths = data.baths.toString().padStart(2, '0');
                const sqft = data.sqft.toLocaleString();
                const parking = data.parking.toString().padStart(2, '0');

                // Update active tab
                blueprintTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Fade transition
                gsap.to([blueprintTitle, blueprintDesc, blueprintImg, specBeds, specBaths, specSqft, specParking], {
                    opacity: 0,
                    y: 10,
                    duration: 0.3,
                    onComplete: () => {
                        blueprintTitle.textContent = data.title;
                        blueprintDesc.textContent = data.desc;
                        blueprintImg.src = data.image;
                        specBeds.textContent = beds;
                        specBaths.textContent = baths;
                        specSqft.textContent = sqft;
                        specParking.textContent = parking;

                        gsap.to([blueprintTitle, blueprintDesc, blueprintImg, specBeds, specBaths, specSqft, specParking], {
                            opacity: 1,
                            y: 0,
                            duration: 0.5,
                            stagger: 0.05
                        });
                    }
                });
            });
        });
    }

    const header = document.querySelector('header');
    if (header) {
        ScrollTrigger.create({
            start: 'top -50',
            onEnter: () => header.classList.add('scrolled'),
            onLeaveBack: () => header.classList.remove('scrolled'),
        });
    }

    // Update active nav link based on current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Initialize Mobile Menu
    if (typeof initMobileMenu === 'function') {
        initMobileMenu();
    }
}

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Custom Liquid Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower) {
    document.body.classList.add('has-custom-cursor');
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
        gsap.to(follower, { x: e.clientX - 20, y: e.clientY - 20, duration: 0.2 });
    });
}

// Cursor Interactions
document.querySelectorAll('a, button, .service-item, .horizontal-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(follower, { scale: 2.5, backgroundColor: 'rgba(212, 175, 55, 0.1)', duration: 0.4 });
    });
    item.addEventListener('mouseleave', () => {
        gsap.to(follower, { scale: 1, backgroundColor: 'transparent', duration: 0.4 });
    });
});

// Hero Mask Entrance
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    tl.to('.mask-inner', {
        y: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out"
    })
        .from('.hero-image-inner img', {
            scale: 1.2,
            duration: 3,
            ease: "power2.out"
        }, "-=1.5");
});

// Header Dynamic Transition moved to initHeaderLogic()

// Enhanced Horizontal Scroll for Portfolio
const horizontalWrap = document.querySelector('.horizontal-wrap');
if (horizontalWrap) {
    const sections = gsap.utils.toArray(".horizontal-item");
    const progressBar = document.querySelector('.portfolio-progress-bar');
    const currSlideLabel = document.getElementById('curr-slide');

    // Enhanced Horizontal Scroll for Portfolio (All Devices)
    let scrollTween = gsap.to(horizontalWrap, {
        x: () => -(horizontalWrap.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: "#portfolio",
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + (horizontalWrap.scrollWidth - window.innerWidth),
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                // Update Progress Bar
                if (progressBar) progressBar.style.width = `${self.progress * 100}%`;

                // Update Slide Counter and Active State
                const progressPerSection = 1 / (sections.length + 0.5); // Adjusted for header
                const currentIndex = Math.floor(self.progress / progressPerSection);
                if (currSlideLabel && currentIndex > 0) {
                    currSlideLabel.textContent = `0${Math.min(currentIndex, sections.length)}`;
                }
            }
        }
    });

    // Parallax Effect for Portfolio Images
    sections.forEach((section) => {
        const image = section.querySelector('img');
        gsap.fromTo(image,
            { x: "-20%" },
            {
                x: "20%",
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    containerAnimation: scrollTween,
                    start: "left right",
                    end: "right left",
                    scrub: true
                }
            }
        );

        // Text Reveal Animation
        ScrollTrigger.create({
            trigger: section,
            containerAnimation: scrollTween,
            start: "left 60%",
            end: "right 40%",
            onEnter: () => section.classList.add('active'),
            onLeave: () => section.classList.remove('active'),
            onEnterBack: () => section.classList.add('active'),
            onLeaveBack: () => section.classList.remove('active'),
        });
    });
}

// Reveal Animations
const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((el) => {
    gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none"
        }
    });
});

// Image Parallax
document.querySelectorAll('img').forEach(img => {
    if (img.parentElement.id !== 'hero') {
        gsap.to(img, {
            y: -40,
            scrollTrigger: {
                trigger: img,
                scrub: true,
                start: "top bottom",
                end: "bottom top"
            }
        });
    }
});

// Testimonial Slider GSAP Animation Logic
const slides = document.querySelectorAll('.testimonial-slide');
let currentSlide = 0;

function nextSlide() {
    const prevSlide = slides[currentSlide];
    currentSlide = (currentSlide + 1) % slides.length;
    const incomingSlide = slides[currentSlide];

    const tl = gsap.timeline();

    // Outgoing
    tl.to(prevSlide, {
        opacity: 0,
        y: -15,
        scale: 0.98,
        filter: "blur(5px)",
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
            prevSlide.style.visibility = 'hidden';
        }
    });

    // Incoming
    tl.fromTo(incomingSlide,
        { opacity: 0, y: 15, scale: 1.02, filter: "blur(5px)", visibility: 'visible' },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out"
        },
        "-=0.5"
    );
}

// Initial State
if (slides.length > 0) {
    slides.forEach((s, i) => {
        if (i !== 0) s.style.visibility = 'hidden';
    });
    gsap.set(slides[0], { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", visibility: 'visible' });
    setInterval(nextSlide, 5000);
}

// 3D Entrance Animation for Why Choose Us (RUSH Effect)
const whyTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#why-choose-us",
        start: "top 85%",
        toggleActions: "play none none none"
    }
});

whyTl.from(".why-animate", {
    x: -120,
    opacity: 0,
    rotateY: 20,
    duration: 1.4,
    stagger: 0.15,
    ease: "back.out(1.7)",
    clearProps: "all"
})
    .from(".why-card-1", {
        x: -300,
        y: -300,
        rotate: -15,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1.2")
    .from(".why-card-2", {
        x: 300,
        y: -300,
        rotate: 15,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1.1")
    .from(".why-card-3", {
        x: -300,
        y: 300,
        rotate: 15,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1")
    .from(".why-card-4", {
        x: 300,
        y: 300,
        rotate: -15,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "all"
    }, "-=0.9")
    .from(".why-image-animate", {
        x: 200,
        scale: 1.1,
        opacity: 0,
        rotateY: -25,
        duration: 1.8,
        ease: "back.out(1.4)",
        clearProps: "all"
    }, "-=1.5");

// 3D Entrance Animation for Luxury Services (RUSH Effect)
const serviceTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#services",
        start: "top 85%",
        toggleActions: "play none none none"
    }
});

serviceTl.from(".service-header-rush", {
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power3.out",
    clearProps: "all"
})
    .from(".service-rush-1", {
        x: -300,
        opacity: 0,
        rotateY: 25,
        duration: 1.4,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1")
    .from(".service-rush-2", {
        x: 300,
        opacity: 0,
        rotateY: -25,
        duration: 1.4,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1.2")
    .from(".service-rush-3", {
        y: 200,
        x: -150,
        opacity: 0,
        rotateZ: -10,
        duration: 1.3,
        ease: "back.out(1.5)",
        clearProps: "all"
    }, "-=1.1")
    .from(".service-rush-4", {
        y: 200,
        x: 150,
        opacity: 0,
        rotateZ: 10,
        duration: 1.3,
        ease: "back.out(1.5)",
        clearProps: "all"
    }, "-=1.1");

// 3D Entrance Animation for Experts (RUSH Effect)
const expertTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#experts",
        start: "top 85%",
        toggleActions: "play none none none"
    }
});

expertTl.from(".expert-rush-header", {
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power3.out",
    clearProps: "all"
})
    .from(".expert-rush-1", {
        x: -300,
        opacity: 0,
        rotateY: 30,
        duration: 1.5,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1")
    .from(".expert-rush-2", {
        y: 300,
        opacity: 0,
        rotateX: -30,
        duration: 1.5,
        ease: "back.out(1.5)",
        clearProps: "all"
    }, "-=1.2")
    .from(".expert-rush-3", {
        x: 300,
        opacity: 0,
        rotateY: -30,
        duration: 1.5,
        ease: "power4.out",
        clearProps: "all"
    }, "-=1.2");

// Initialize Testimonial Swiper
const testimonialSwiper = new Swiper('.swiper-testimonial', {
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    effect: 'slide',
    speed: 1000,
    grabCursor: true,
});

// Success Stats Counting Animation
const countStats = () => {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing (outQuad)
            const easedProgress = progress * (2 - progress);
            const current = Math.floor(easedProgress * target);

            stat.textContent = current + (target === 100 ? '%' : '+');

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = target + (target === 100 ? '%' : '+');
            }
        };
        requestAnimationFrame(updateCount);
    });
};

// Stats & Testimonials Rush Animation
const statsTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#success-stats",
        start: "top 80%",
        onEnter: countStats
    }
});

statsTl.from(".stat-glass-card", {
    y: 60,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power4.out",
    clearProps: "all"
});

gsap.from(".testimonial-rush-header", {
    scrollTrigger: {
        trigger: "#testimonials",
        start: "top 75%",
    },
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: "expo.out"
});

// 3D Tilt Effect for Stats Items & Feature Cards
const tiltElements = document.querySelectorAll('.stat-item, .feature-card, .why-card, .service-card-niddo, .expert-card, .stat-glass-card');
tiltElements.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        gsap.to(item, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.8,
            ease: "power4.out"
        });
    });
});

// Cinematic Video Logic
const initVideoLogic = () => {
    const bgVideo = document.getElementById('bg-video');
    const videoProgress = document.getElementById('video-progress');
    const videoCount = document.getElementById('video-count');
    const videos = [
        'assets/video1.mp4',
        'assets/video2.mp4',
        'assets/video3.mp4'
    ];
    let currentVideoIndex = 0;

    function changeVideo() {
        currentVideoIndex = (currentVideoIndex + 1) % videos.length;

        // Start Fade Out
        if (bgVideo) bgVideo.style.opacity = '0';

        setTimeout(() => {
            if (bgVideo) {
                bgVideo.src = videos[currentVideoIndex];
                bgVideo.load();
                bgVideo.play();
                bgVideo.style.opacity = '1';
            }
            if (videoCount) videoCount.textContent = `0${currentVideoIndex + 1}`;

            // Reset Progress Bar
            if (videoProgress) {
                videoProgress.style.transition = 'none';
                videoProgress.style.width = '0%';
                setTimeout(() => {
                    videoProgress.style.transition = 'all 8000ms ease-linear';
                    videoProgress.style.width = '100%';
                }, 50);
            }
        }, 1000);
    }

    if (bgVideo) {
        // Initial Progress Bar Animation
        setTimeout(() => {
            if (videoProgress) videoProgress.style.width = '100%';
        }, 100);

        // Change video every 8 seconds
        setInterval(changeVideo, 8000);
    }
};

// Initialize after load
window.addEventListener('DOMContentLoaded', initVideoLogic);

// FAQ Accordion Logic
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const isActive = item.classList.contains('active');

        // Close all items
        document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));

        // Toggle if it wasn't already active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Mobile Menu Logic
function initMobileMenu() {
    const toggle = document.getElementById("mobile-toggle");
    const nav = document.getElementById("main-nav");
    const overlay = document.getElementById("mobile-overlay");
    const body = document.body;

    if (toggle && nav && overlay) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
            overlay.classList.toggle("active");
            body.style.overflow = nav.classList.contains("active") ? "hidden" : "auto";
            
            // Switch icon
            const icon = toggle.querySelector("i");
            if (nav.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");
            } else {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });

        overlay.addEventListener("click", () => {
            nav.classList.remove("active");
            overlay.classList.remove("active");
            body.style.overflow = "auto";
            toggle.querySelector("i").classList.replace("fa-times", "fa-bars");
        });

        // Close on link click
        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                overlay.classList.remove("active");
                body.style.overflow = "auto";
                toggle.querySelector("i").classList.replace("fa-times", "fa-bars");
            });
        });
    }
}
